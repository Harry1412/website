import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { BACKDROPS, NEAR_LAYERS } from './backdrops'
import { CHARACTERS, REQUIRED_CHARACTERS, SCENES } from './scenes'
import { RobotPlayer, Sprite } from './sprites'

// Scroll distance per scene, in viewport heights. Higher means a slower walk.
const TRACK_PER_SCENE = 130

// Fraction of each scene's scroll segment spent holding still. Without this a
// single hard flick can carry the camera straight past a character.
const SCENE_HOLD = 0.62

function scenePosition(p) {
  const span = SCENES.length - 1
  if (span <= 0) return 0
  const raw = p * span
  const segment = Math.min(span - 1, Math.floor(raw))
  const local = raw - segment
  const travel = Math.max(0, (local - SCENE_HOLD) / (1 - SCENE_HOLD))
  const eased = travel * travel * (3 - 2 * travel)
  return segment + eased
}

function Dialogue({ character, onClose }) {
  const [index, setIndex] = useState(0)
  const [typed, setTyped] = useState(0)
  const line = character.lines[index]
  const isLast = index === character.lines.length - 1
  const done = typed >= line.length

  useEffect(() => {
    setTyped(0)
  }, [index])

  useEffect(() => {
    if (typed >= line.length) return undefined
    const timer = setTimeout(() => {
      setTyped((n) => Math.min(line.length, n + 2))
    }, 14)
    return () => clearTimeout(timer)
  }, [typed, line])

  const advance = useCallback(() => {
    if (typed < line.length) {
      setTyped(line.length)
      return
    }
    if (!isLast) setIndex((i) => i + 1)
    else onClose()
  }, [typed, line.length, isLast, onClose])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault()
        advance()
      } else if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [advance, onClose])

  return (
    <div
      className="mr-dialogue"
      role="dialog"
      aria-label={`Conversation with ${character.name}`}
      onClick={advance}
    >
      <div className="mr-dialogue-bar">
        <span className="mr-dialogue-name">{character.name}</span>
        <span className="mr-dialogue-role">{character.role}</span>
        <span className="mr-dialogue-count">
          {index + 1} / {character.lines.length}
        </span>
        <button
          type="button"
          className="mr-dialogue-close"
          onClick={(e) => {
            e.stopPropagation()
            onClose()
          }}
          aria-label="End conversation"
        >
          esc
        </button>
      </div>
      <p className="mr-dialogue-text">
        {line.slice(0, typed)}
        <span className="mr-dialogue-caret" aria-hidden="true" />
      </p>
      <div className="mr-dialogue-foot">
        <span>
          {done ? (isLast ? 'end transmission' : 'continue') : 'decrypting'}
        </span>
        <span className="mr-dialogue-key">click / enter</span>
      </div>
    </div>
  )
}

export default function MrRobotGame({ onExit }) {
  const gameRef = useRef(null)
  const trackRef = useRef(null)
  const worldRef = useRef(null)
  const progressRef = useRef(null)
  const walkTimer = useRef(0)
  const feltRef = useRef(false)

  const [started, setStarted] = useState(false)
  const [feltScroll, setFeltScroll] = useState(false)
  const [sceneIndex, setSceneIndex] = useState(0)
  const [walking, setWalking] = useState(false)
  const [contacted, setContacted] = useState(() => new Set())
  const [active, setActive] = useState(null)
  const [complete, setComplete] = useState(false)

  const found = REQUIRED_CHARACTERS.filter((c) => contacted.has(c.id)).length

  // start at the top of the game before the camera effect records its origin
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  // Locking the body (not <html>) freezes scrolling while keeping the sticky
  // stage stuck. Setting overflow on <html> would unstick it.
  useEffect(() => {
    const locked = !started || !!active || complete
    const previous = document.body.style.overflow
    if (locked) document.body.style.overflow = 'hidden'
    const raf = requestAnimationFrame(() => {
      window.dispatchEvent(new Event('resize'))
    })
    return () => {
      cancelAnimationFrame(raf)
      document.body.style.overflow = previous
    }
  }, [started, active, complete])

  // map the page's own scroll to the horizontal camera position
  useLayoutEffect(() => {
    const section = gameRef.current
    const track = trackRef.current
    const world = worldRef.current
    if (!section || !track || !world) return undefined

    const nav = document.querySelector('.nav')
    let navH = 0
    let frame = 0
    let lastY = window.scrollY
    let moving = false

    const syncNav = () => {
      const navHeight = nav
        ? Math.round(nav.getBoundingClientRect().height)
        : 56
      const lights = nav?.querySelector('.xmas-lights')
      const next = navHeight + (lights ? lights.offsetHeight : 0)
      if (next !== navH) {
        navH = next
        section.style.setProperty('--nav-h', `${navH}px`)
      }
    }

    const apply = () => {
      frame = 0
      const sectionTop = section.getBoundingClientRect().top + window.scrollY
      const distance = track.offsetHeight
      const p =
        distance > 0
          ? Math.min(1, Math.max(0, (window.scrollY - sectionTop) / distance))
          : 0
      const pos = scenePosition(p)
      const camX = pos * section.clientWidth
      world.style.transform = `translate3d(${-camX}px, 0, 0)`
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${p})`
      }

      for (let i = 0; i < world.children.length; i++) {
        const local = Math.max(-1, Math.min(1, pos - i))
        world.children[i].style.setProperty('--px', String(local))
      }

      const next = Math.round(pos)
      setSceneIndex((prev) => (prev === next ? prev : next))

      if (Math.abs(window.scrollY - lastY) > 0.5) {
        if (!feltRef.current) {
          feltRef.current = true
          setFeltScroll(true)
        }
        if (!moving) {
          moving = true
          setWalking(true)
        }
        clearTimeout(walkTimer.current)
        walkTimer.current = setTimeout(() => {
          moving = false
          setWalking(false)
        }, 150)
      }
      lastY = window.scrollY
    }

    const onScroll = () => {
      if (frame) return
      frame = requestAnimationFrame(apply)
    }

    syncNav()
    apply()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    const observer =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            syncNav()
            onScroll()
          })
        : null
    if (observer && nav) observer.observe(nav)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (observer) observer.disconnect()
      if (frame) cancelAnimationFrame(frame)
      clearTimeout(walkTimer.current)
    }
  }, [])

  const goToScene = useCallback((index) => {
    const section = gameRef.current
    const track = trackRef.current
    if (!section || !track) return
    const span = Math.max(1, SCENES.length - 1)
    const clamped = Math.max(0, Math.min(SCENES.length - 1, index))
    const top = section.getBoundingClientRect().top + window.scrollY
    window.scrollTo({
      top: top + (clamped / span) * track.offsetHeight,
      behavior: 'smooth',
    })
  }, [])

  // A single huge wheel event can cross several scenes before the camera
  // repaints. Cap those gestures inside the game so nobody is skipped.
  useEffect(() => {
    if (!started || complete) return undefined
    const onWheel = (e) => {
      if (active || e.ctrlKey) return
      if (Math.abs(e.deltaY) <= 400) return
      const section = gameRef.current
      if (!section) return
      const rect = section.getBoundingClientRect()
      const navH =
        parseFloat(
          getComputedStyle(section).getPropertyValue('--nav-h'),
        ) || 0
      const inGame =
        rect.top <= navH + 1 && rect.bottom >= window.innerHeight
      if (!inGame) return
      e.preventDefault()
      window.scrollBy(0, Math.sign(e.deltaY) * window.innerHeight * 0.55)
    }
    window.addEventListener('wheel', onWheel, { passive: false })
    return () => window.removeEventListener('wheel', onWheel)
  }, [started, active, complete])

  useEffect(() => {
    const onKey = (e) => {
      if (active) return
      if (!started) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          setStarted(true)
        } else if (e.key === 'Escape') {
          onExit()
        }
        return
      }
      if (e.key === 'Escape') {
        if (complete) setComplete(false)
        else onExit()
        return
      }
      if (complete) return
      const pageStep = window.innerHeight * 0.75
      if (e.key === 'ArrowDown' || e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault()
        window.scrollBy({
          top: e.key === ' ' ? pageStep : 140,
          behavior: 'smooth',
        })
      } else if (e.key === 'ArrowUp' || e.key === 'ArrowLeft') {
        e.preventDefault()
        window.scrollBy({ top: -140, behavior: 'smooth' })
      } else if (e.key === 'PageDown' || e.key === 'PageUp') {
        e.preventDefault()
        window.scrollBy({
          top: (e.key === 'PageDown' ? 1 : -1) * window.innerHeight * 0.6,
          behavior: 'smooth',
        })
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [active, started, complete, onExit])

  const begin = useCallback(() => {
    setStarted(true)
    requestAnimationFrame(() => {
      gameRef.current?.focus({ preventScroll: true })
    })
  }, [])

  const closeDialogue = useCallback(() => {
    if (!active) return
    const character = active
    setActive(null)
    if (contacted.has(character.id)) return
    const next = new Set(contacted)
    next.add(character.id)
    setContacted(next)
    if (
      !character.optional &&
      REQUIRED_CHARACTERS.every((c) => next.has(c.id))
    ) {
      setComplete(true)
    }
  }, [active, contacted])

  const scene = SCENES[sceneIndex]

  return (
    <section
      className={`mr-game${active ? ' is-talking' : ''}`}
      ref={gameRef}
      tabIndex={-1}
      role="region"
      aria-label="Mr. Robot game"
    >
      <div className="mr-stage">
        <div className="mr-world" ref={worldRef}>
          {SCENES.map((s) => (
            <section
              key={s.id}
              className="mr-scene"
              data-tone={s.tone}
              style={{ '--px': 0 }}
            >
              <div className="mr-sky" />
              <div className="mr-far">{BACKDROPS[s.id]}</div>
              <div className="mr-floor" />
              {CHARACTERS.filter((c) => c.scene === s.id).map((c) => {
                const met = contacted.has(c.id)
                return (
                  <button
                    key={c.id}
                    type="button"
                    className={`mr-character${met ? ' is-met' : ''}`}
                    data-size={c.size || 'md'}
                    style={{ left: `${c.x}%` }}
                    onClick={() => setActive(c)}
                    aria-label={`Talk to ${c.name}`}
                  >
                    <span className="mr-char-tag">{c.name}</span>
                    <span className="mr-char-cue" aria-hidden="true">
                      {met ? 'met' : 'talk'}
                    </span>
                    <Sprite name={c.sprite} />
                  </button>
                )
              })}
              {NEAR_LAYERS[s.id] && (
                <div className="mr-near">{NEAR_LAYERS[s.id]}</div>
              )}
            </section>
          ))}
        </div>

        <div className="mr-player" data-walking={walking ? 'true' : 'false'}>
          <RobotPlayer />
        </div>

        <div className="mr-hud">
          <div className="mr-hud-top">
            <div className="mr-brand">
              <p className="mr-brand-kicker">fsociety // field prototype</p>
              <h1 className="mr-brand-title" data-text="HELLO FRIEND">
                HELLO FRIEND
              </h1>
            </div>
            <div className="mr-hud-right">
              <span className="mr-signal-label" aria-hidden="true">
                signal
              </span>
              <div
                className="mr-signal"
                role="img"
                aria-label={`Signal ${found} of ${REQUIRED_CHARACTERS.length}`}
              >
                {REQUIRED_CHARACTERS.map((c) => (
                  <span
                    key={c.id}
                    className={`mr-signal-block${contacted.has(c.id) ? ' is-on' : ''}`}
                  />
                ))}
              </div>
              <button type="button" className="mr-exit" onClick={onExit}>
                exit
              </button>
            </div>
          </div>

          <div className="mr-hud-bottom">
            <div className="mr-place" key={scene.id}>
              <p className="mr-place-line">
                <span className="mr-place-chapter">{scene.chapter}</span>
                <span className="mr-place-title">{scene.title}</span>
              </p>
              <p className="mr-place-where">{scene.place}</p>
            </div>
            <div className="mr-hud-bottom-right">
              {started && !feltScroll && (
                <p className="mr-scrollhint">
                  scroll to walk
                  <span className="mr-scrollhint-arrow" aria-hidden="true">
                    ↓
                  </span>
                </p>
              )}
              {started && !active && !complete && (
                <div className="mr-scene-nav">
                  <button
                    type="button"
                    className="mr-scene-step"
                    onClick={() => goToScene(sceneIndex - 1)}
                    disabled={sceneIndex <= 0}
                    aria-label="Previous scene"
                  >
                    ↑
                  </button>
                  <span className="mr-scene-count" aria-live="polite">
                    {String(sceneIndex + 1).padStart(2, '0')} /{' '}
                    {String(SCENES.length).padStart(2, '0')}
                  </span>
                  <button
                    type="button"
                    className="mr-scene-step"
                    onClick={() => goToScene(sceneIndex + 1)}
                    disabled={sceneIndex >= SCENES.length - 1}
                    aria-label="Next scene"
                  >
                    ↓
                  </button>
                </div>
              )}
            </div>
          </div>
          <div className="mr-progress" aria-hidden="true">
            <div className="mr-progress-fill" ref={progressRef} />
          </div>
        </div>

        {active && <Dialogue character={active} onClose={closeDialogue} />}

        {!started && (
          <div className="mr-intro">
            <div className="mr-intro-card">
              <p className="mr-intro-kicker">access granted // fsociety</p>
              <h2 className="mr-intro-title">Hello Friend</h2>
              <p className="mr-intro-sub">
                Scroll or swipe to explore the world.
              </p>
              <div className="mr-intro-actions">
                <button type="button" className="mr-begin" onClick={begin}>
                  begin
                </button>
                <button
                  type="button"
                  className="mr-exit mr-exit--large"
                  onClick={onExit}
                >
                  leave
                </button>
              </div>
            </div>
          </div>
        )}

        {complete && (
          <div
            className="mr-intro mr-complete"
            role="dialog"
            aria-labelledby="mr-complete-title"
          >
            <div className="mr-intro-card">
              <p className="mr-intro-kicker">signal assembled</p>
              <h2 className="mr-intro-title" id="mr-complete-title">
                WE ARE FSOCIETY.
              </h2>
              <p className="mr-intro-sub">
                You spoke to everyone. The world is exactly where you left it —
                only now you can see the wiring.
              </p>
              <div className="mr-complete-actions">
                <button
                  type="button"
                  className="mr-begin"
                  onClick={() => setComplete(false)}
                >
                  keep walking
                </button>
                <button
                  type="button"
                  className="mr-exit mr-exit--large"
                  onClick={onExit}
                >
                  leave
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      <div
        className="mr-track"
        ref={trackRef}
        style={{ height: `${SCENES.length * TRACK_PER_SCENE}dvh` }}
      />
    </section>
  )
}
