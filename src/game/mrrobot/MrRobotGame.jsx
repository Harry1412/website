import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react'
import { PuzzleOverlay } from './puzzles'
import { RoomBackdrop } from './rooms'
import {
  CHARACTERS,
  charactersInRoom,
  REQUIRED_CHARACTERS,
  ROOM_HEIGHT,
  ROOM_WIDTH,
  SCENES,
} from './scenes'
import { RobotPlayer, Sprite } from './sprites'

const PLAYER_SPEED = 330
const PLAYER_HALF_W = 12
const PLAYER_HALF_H = 8
const INTERACT_RADIUS = 78
const BOUNDS = { x0: 60, y0: 145, x1: 900, y1: 552 }

const MATRIX_GLYPHS = '01ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+='
const MATRIX_COLUMNS = Array.from({ length: 36 }, (_, column) => ({
  chars: Array.from(
    { length: 160 },
    (_, row) => MATRIX_GLYPHS[(column * 11 + row * 7) % MATRIX_GLYPHS.length],
  ),
  delay: -0.168 - (column % 9) * 0.441,
  duration: 3.78 + (column % 4) * 0.42,
}))

function MatrixTransition() {
  return (
    <div className="mr-transition" aria-hidden="true">
      {MATRIX_COLUMNS.map((column, index) => (
        <span
          className="mr-matrix-column"
          key={index}
          style={{
            left: `${((index + 0.5) / MATRIX_COLUMNS.length) * 100}%`,
            animationDelay: `${column.delay}s`,
            animationDuration: `${column.duration}s`,
          }}
        >
          {`${column.chars.join('\n')}\n${column.chars.join('\n')}`}
        </span>
      ))}
    </div>
  )
}

function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value))
}

function overlaps(x, y, obstacle) {
  return (
    x + PLAYER_HALF_W > obstacle.x &&
    x - PLAYER_HALF_W < obstacle.x + obstacle.w &&
    y + PLAYER_HALF_H > obstacle.y &&
    y - PLAYER_HALF_H < obstacle.y + obstacle.h
  )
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
        <span>{done ? (isLast ? 'end transmission' : 'continue') : 'decrypting'}</span>
        <span className="mr-dialogue-key">click / enter</span>
      </div>
    </div>
  )
}

export default function MrRobotGame({ onExit }) {
  const gameRef = useRef(null)
  const viewportRef = useRef(null)
  const roomRef = useRef(null)
  const playerElRef = useRef(null)
  const playerRef = useRef({ ...SCENES[0].spawn })
  const keysRef = useRef(new Set())
  const nearbyRef = useRef(null)
  const movingRef = useRef(false)
  const cameraRef = useRef({ scale: 1, viewW: ROOM_WIDTH, viewH: ROOM_HEIGHT })
  const toastTimer = useRef(0)
  const transitionTimer = useRef(0)
  const transitionRef = useRef(false)

  const [started, setStarted] = useState(false)
  const [roomIndex, setRoomIndex] = useState(0)
  const [contacted, setContacted] = useState(() => new Set())
  const [solvedRooms, setSolvedRooms] = useState(() => new Set())
  const [active, setActive] = useState(null)
  const [puzzleOpen, setPuzzleOpen] = useState(false)
  const [complete, setComplete] = useState(false)
  const [transitioning, setTransitioning] = useState(false)
  const [nearby, setNearby] = useState(null)
  const [moving, setMoving] = useState(false)
  const [toast, setToast] = useState(null)

  const scene = SCENES[roomIndex]
  const solved = solvedRooms.has(scene.id)
  const found = REQUIRED_CHARACTERS.filter((c) => contacted.has(c.id)).length
  const modalOpen = !!active || puzzleOpen || complete || transitioning

  const showToast = useCallback((text) => {
    setToast({ id: Date.now(), text })
    clearTimeout(toastTimer.current)
    toastTimer.current = setTimeout(() => setToast(null), 2600)
  }, [])

  useEffect(
    () => () => {
      clearTimeout(toastTimer.current)
      clearTimeout(transitionTimer.current)
    },
    [],
  )

  // The game fills the viewport under the site nav, so the page itself should
  // never scroll while it is open.
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [])

  useLayoutEffect(() => {
    const section = gameRef.current
    if (!section) return undefined
    const nav = document.querySelector('.nav')
    const measure = () => {
      if (!nav) return
      const lights = nav.querySelector('.xmas-lights')
      const height = Math.round(nav.getBoundingClientRect().height + (lights?.offsetHeight || 0))
      section.style.setProperty('--nav-h', `${height}px`)
    }
    measure()
    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    if (observer && nav) observer.observe(nav)
    window.addEventListener('resize', measure)
    return () => {
      window.removeEventListener('resize', measure)
      if (observer) observer.disconnect()
    }
  }, [])

  const updateCamera = useCallback(() => {
    const room = roomRef.current
    if (!room) return
    const { scale, viewW, viewH } = cameraRef.current
    const player = playerRef.current
    const camX =
      viewW >= ROOM_WIDTH
        ? (ROOM_WIDTH - viewW) / 2
        : clamp(player.x - viewW / 2, 0, ROOM_WIDTH - viewW)
    const camY =
      viewH >= ROOM_HEIGHT
        ? (ROOM_HEIGHT - viewH) / 2
        : clamp(player.y - viewH / 2, 0, ROOM_HEIGHT - viewH)
    room.style.transform = `translate3d(${-camX * scale}px, ${-camY * scale}px, 0) scale(${scale})`
  }, [])

  useLayoutEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return undefined
    const fit = () => {
      const { width, height } = viewport.getBoundingClientRect()
      if (!width || !height) return
      // Desktop gets the whole room framed; narrow or short screens fill the
      // viewport and let the camera follow the player. Phones zoom in 1.5x so
      // the playfield reads clearly and the camera shows about two-thirds of it.
      const compact = width < 900 || height < 460
      const smallScreen = width <= 720
      const fitScale = compact
        ? Math.max(width / ROOM_WIDTH, height / ROOM_HEIGHT)
        : Math.min(width / ROOM_WIDTH, height / ROOM_HEIGHT)
      const scale = fitScale * (smallScreen ? 1.5 : 1)
      cameraRef.current = {
        scale,
        viewW: width / scale,
        viewH: height / scale,
      }
      updateCamera()
    }
    fit()
    const observer =
      typeof ResizeObserver !== 'undefined' ? new ResizeObserver(fit) : null
    observer?.observe(viewport)
    window.addEventListener('resize', fit)
    return () => {
      window.removeEventListener('resize', fit)
      observer?.disconnect()
    }
  }, [updateCamera, roomIndex])

  const placePlayer = useCallback(() => {
    const el = playerElRef.current
    if (!el) return
    el.style.left = `${playerRef.current.x}px`
    el.style.top = `${playerRef.current.y}px`
    updateCamera()
  }, [updateCamera])

  useLayoutEffect(() => {
    playerRef.current = { ...scene.spawn }
    keysRef.current.clear()
    nearbyRef.current = null
    movingRef.current = false
    setNearby(null)
    setMoving(false)
    placePlayer()
  }, [scene.id, scene.spawn, placePlayer])

  const goToRoom = useCallback((nextIndex) => {
    if (transitionRef.current) return
    transitionRef.current = true
    setTransitioning(true)
    setRoomIndex(clamp(nextIndex, 0, SCENES.length - 1))
    keysRef.current.clear()
    setActive(null)
    setPuzzleOpen(false)
    clearTimeout(toastTimer.current)
    setToast(null)
    transitionTimer.current = setTimeout(() => {
      transitionRef.current = false
      setTransitioning(false)
      requestAnimationFrame(() => gameRef.current?.focus({ preventScroll: true }))
    }, 850)
  }, [])

  const interact = useCallback(
    (target = nearby) => {
      if (!target) {
        showToast('Nothing in reach.')
        return
      }
      if (target.type === 'npc') {
        setActive(target.character)
        keysRef.current.clear()
        return
      }
      if (target.type === 'puzzle') {
        setPuzzleOpen(true)
        keysRef.current.clear()
        return
      }
      if (target.type === 'entry') {
        if (roomIndex === 0) {
          showToast('The signal starts here.')
          return
        }
        goToRoom(roomIndex - 1)
        return
      }
      if (!solved) {
        showToast(`Locked. ${scene.objective}`)
        return
      }
      if (roomIndex === SCENES.length - 1) {
        setComplete(true)
        keysRef.current.clear()
        return
      }
      goToRoom(roomIndex + 1)
    },
    [goToRoom, nearby, roomIndex, scene.objective, showToast, solved],
  )

  const getNearby = useCallback(() => {
    const player = playerRef.current
    const candidates = charactersInRoom(scene.id).map((character) => ({
      key: `npc-${character.id}`,
      type: 'npc',
      x: character.x,
      y: character.y,
      character,
      label: `Talk to ${character.name}`,
    }))
    if (!solved) {
      candidates.push({
        key: 'puzzle',
        type: 'puzzle',
        x: scene.puzzle.x,
        y: scene.puzzle.y,
        label: scene.puzzle.label,
      })
    }
    candidates.push({
      key: 'exit',
      type: 'exit',
      x: scene.exit.x,
      y: scene.exit.y,
      label: solved ? `Enter ${scene.exitTo}` : 'Locked exit',
    })
    if (roomIndex > 0) {
      candidates.push({
        key: 'entry',
        type: 'entry',
        x: scene.entry.x,
        y: scene.entry.y,
        label: `Back to ${SCENES[roomIndex - 1].title}`,
      })
    }
    let nearest = null
    let distance = INTERACT_RADIUS
    for (const candidate of candidates) {
      const d = Math.hypot(candidate.x - player.x, candidate.y - player.y)
      if (d <= distance) {
        distance = d
        nearest = candidate
      }
    }
    return nearest
  }, [roomIndex, scene, solved])

  useEffect(() => {
    const el = playerElRef.current
    if (el) {
      el.style.left = `${playerRef.current.x}px`
      el.style.top = `${playerRef.current.y}px`
    }
    updateCamera()
    const next = getNearby()
    if (next?.key !== nearbyRef.current?.key) {
      nearbyRef.current = next
      setNearby(next)
    }
  }, [getNearby, updateCamera])

  useEffect(() => {
    if (!started || modalOpen) return undefined
    let frame = 0
    let last = performance.now()

    const step = (now) => {
      const dt = Math.min(0.045, Math.max(0, (now - last) / 1000))
      last = now
      const keys = keysRef.current
      let dx = 0
      let dy = 0
      if (keys.has('w') || keys.has('arrowup')) dy -= 1
      if (keys.has('s') || keys.has('arrowdown')) dy += 1
      if (keys.has('a') || keys.has('arrowleft')) dx -= 1
      if (keys.has('d') || keys.has('arrowright')) dx += 1

      if (dx || dy) {
        const length = Math.hypot(dx, dy)
        dx /= length
        dy /= length
        const amount = PLAYER_SPEED * dt
        const player = playerRef.current
        const nextX = clamp(
          player.x + dx * amount,
          BOUNDS.x0 + PLAYER_HALF_W,
          BOUNDS.x1 - PLAYER_HALF_W,
        )
        if (!scene.obstacles.some((obstacle) => overlaps(nextX, player.y, obstacle))) {
          player.x = nextX
        }
        const nextY = clamp(
          player.y + dy * amount,
          BOUNDS.y0 + PLAYER_HALF_H,
          BOUNDS.y1 - PLAYER_HALF_H,
        )
        if (!scene.obstacles.some((obstacle) => overlaps(player.x, nextY, obstacle))) {
          player.y = nextY
        }
        const el = playerElRef.current
        if (el) {
          el.style.left = `${player.x}px`
          el.style.top = `${player.y}px`
          if (Math.abs(dx) >= Math.abs(dy)) {
            el.dataset.facing = dx < 0 ? 'left' : 'right'
          } else {
            el.dataset.facing = dy < 0 ? 'up' : 'down'
          }
        }
        if (!movingRef.current) {
          movingRef.current = true
          setMoving(true)
        }
        updateCamera()
      } else if (movingRef.current) {
        movingRef.current = false
        setMoving(false)
      }

      const nextNearby = getNearby()
      if (
        nextNearby?.key !== nearbyRef.current?.key ||
        nextNearby?.label !== nearbyRef.current?.label
      ) {
        nearbyRef.current = nextNearby
        setNearby(nextNearby)
      }

      frame = requestAnimationFrame(step)
    }

    frame = requestAnimationFrame(step)
    return () => cancelAnimationFrame(frame)
  }, [getNearby, modalOpen, scene.obstacles, started, updateCamera])

  useEffect(() => {
    const down = (e) => {
      if (active || puzzleOpen || transitioning) return
      if (!started) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          setStarted(true)
        } else if (e.key === 'Escape') {
          onExit()
        }
        return
      }
      if (complete) {
        if (e.key === 'Escape') setComplete(false)
        return
      }
      const key = e.key.toLowerCase()
      if (['w', 'a', 's', 'd', 'arrowup', 'arrowdown', 'arrowleft', 'arrowright'].includes(key)) {
        e.preventDefault()
        keysRef.current.add(key)
        return
      }
      if (key === 'e' || key === 'enter' || key === ' ') {
        e.preventDefault()
        interact(nearby)
        return
      }
      if (key === 'escape') {
        e.preventDefault()
        onExit()
      }
    }
    const up = (e) => {
      keysRef.current.delete(e.key.toLowerCase())
    }
    const blur = () => keysRef.current.clear()
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', blur)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', blur)
    }
  }, [active, complete, interact, nearby, onExit, puzzleOpen, started, transitioning])

  const begin = useCallback(() => {
    setStarted(true)
    requestAnimationFrame(() => gameRef.current?.focus({ preventScroll: true }))
  }, [])

  const closeDialogue = useCallback(() => {
    if (!active) return
    const character = active
    setActive(null)
    if (contacted.has(character.id)) return
    setContacted((current) => {
      if (current.has(character.id)) return current
      const next = new Set(current)
      next.add(character.id)
      if (
        !character.optional &&
        REQUIRED_CHARACTERS.every((required) => next.has(required.id))
      ) {
        showToast('All signals found. Every voice heard.')
      }
      return next
    })
  }, [active, contacted, showToast])

  const solveRoom = useCallback(() => {
    setSolvedRooms((current) => {
      if (current.has(scene.id)) return current
      const next = new Set(current)
      next.add(scene.id)
      return next
    })
    showToast('Lock bypassed. The next door is open.')
  }, [scene.id, showToast])

  const closePuzzle = useCallback(() => {
    setPuzzleOpen(false)
    keysRef.current.clear()
    requestAnimationFrame(() => gameRef.current?.focus({ preventScroll: true }))
  }, [])

  const doorTarget = (type) => ({
    type,
    x: type === 'entry' ? scene.entry.x : scene.exit.x,
    y: type === 'entry' ? scene.entry.y : scene.exit.y,
  })

  const puzzleTarget = {
    type: 'puzzle',
    x: scene.puzzle.x,
    y: scene.puzzle.y,
  }

  const roomCharacters = charactersInRoom(scene.id)

  return (
    <section
      className={`mr-game${modalOpen ? ' is-modal' : ''}`}
      data-tone={scene.tone}
      data-room={scene.id}
      ref={gameRef}
      tabIndex={-1}
      role="region"
      aria-label="Mr. Robot game"
    >
      <div className="mr-stage">
        <div className="mr-viewport" ref={viewportRef}>
          <div className="mr-room" key={scene.id} ref={roomRef}>
            <RoomBackdrop room={scene.id} />

            {roomCharacters.map((character) => {
              const met = contacted.has(character.id)
              const isNear = nearby?.type === 'npc' && nearby.character.id === character.id
              return (
                <button
                  key={character.id}
                  type="button"
                  className={`mr-actor${met ? ' is-met' : ''}${isNear ? ' is-near' : ''}`}
                  data-size={character.size || 'md'}
                  style={{ left: `${character.x}px`, top: `${character.y}px` }}
                  onClick={() => {
                    if (isNear) interact({ type: 'npc', character })
                    else showToast(`Walk closer to ${character.name}.`)
                  }}
                  aria-label={`Talk to ${character.name}`}
                >
                  <span className="mr-actor-shadow" aria-hidden="true" />
                  <span className="mr-actor-tag">{character.name}</span>
                  <Sprite name={character.sprite} />
                </button>
              )
            })}

            {!solved && (
              <button
                type="button"
                className="mr-hotspot"
                style={{ left: `${scene.puzzle.x}px`, top: `${scene.puzzle.y}px` }}
                onClick={() => interact(puzzleTarget)}
                aria-label={`Use ${scene.puzzle.label}`}
              >
                <span className="mr-hotspot-icon">!</span>
                <span className="mr-hotspot-label">{scene.puzzle.label}</span>
              </button>
            )}

            <button
              type="button"
              className={`mr-door mr-door--exit${solved ? ' is-open' : ' is-locked'}`}
              style={{ left: `${scene.exit.x}px`, top: `${scene.exit.y}px` }}
              onClick={() => interact(doorTarget('exit'))}
              aria-label={solved ? `Exit to ${scene.exitTo}` : `Locked exit to ${scene.exitTo}`}
            >
              <span className="mr-door-led" aria-hidden="true" />
              <span className="mr-door-label">{solved ? 'OPEN' : 'LOCKED'}</span>
            </button>

            {roomIndex > 0 && (
              <button
                type="button"
                className="mr-door mr-door--entry"
                style={{ left: `${scene.entry.x}px`, top: `${scene.entry.y}px` }}
                onClick={() => interact(doorTarget('entry'))}
                aria-label={`Back to ${SCENES[roomIndex - 1].title}`}
              >
                <span className="mr-door-led" aria-hidden="true" />
                <span className="mr-door-label">BACK</span>
              </button>
            )}

            <div
              className="mr-player"
              ref={playerElRef}
              style={{ left: `${playerRef.current.x}px`, top: `${playerRef.current.y}px` }}
              data-walking={moving ? 'true' : 'false'}
              data-facing="down"
            >
              <span className="mr-player-shadow" aria-hidden="true" />
              <RobotPlayer />
            </div>
          </div>
          <div className="mr-scanlines" aria-hidden="true" />
          <div className="mr-vignette" aria-hidden="true" />
        </div>

        <div className="mr-hud">
          <div className="mr-hud-top">
            <div className="mr-brand">
              <p className="mr-brand-kicker">
                fsociety // room {scene.chapter} / {String(SCENES.length).padStart(2, '0')}
              </p>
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
                {REQUIRED_CHARACTERS.map((character) => (
                  <span
                    key={character.id}
                    className={`mr-signal-block${contacted.has(character.id) ? ' is-on' : ''}`}
                  />
                ))}
              </div>
              <button type="button" className="mr-exit" onClick={onExit}>
                exit
              </button>
            </div>
          </div>

          <div className="mr-mission" key={scene.id}>
            <p className="mr-mission-label">{solved ? 'door open' : 'task'}</p>
            <p className="mr-mission-text">
              {solved ? scene.solvedObjective : scene.objective}
            </p>
          </div>

          <div className="mr-hud-bottom">
            <div className="mr-place">
              <p className="mr-place-line">
                <span className="mr-place-chapter">{scene.chapter}</span>
                <span className="mr-place-title">{scene.title}</span>
              </p>
              <p className="mr-place-where">{scene.place}</p>
            </div>
            <div className="mr-controls" aria-hidden="true">
              <span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> move</span>
              <span><kbd>E</kbd> interact</span>
            </div>
          </div>

          <div className="mr-room-progress" aria-hidden="true">
            {SCENES.map((room, index) => (
              <span
                key={room.id}
                className={`mr-room-pip${solvedRooms.has(room.id) ? ' is-done' : ''}${index === roomIndex ? ' is-current' : ''}`}
              />
            ))}
          </div>
        </div>

        {nearby && !modalOpen && (
          <div className="mr-prompt" role="status">
            <span className="mr-prompt-key">E</span>
            <span>{nearby.label}</span>
          </div>
        )}

        {toast && (
          <div className="mr-toast" role="status" key={toast.id}>
            {toast.text}
          </div>
        )}

        <div className="mr-touch" aria-label="Touch controls">
          <div className="mr-dpad">
            <button type="button" className="mr-dpad-btn mr-dpad-up" aria-label="Move up"
              onPointerDown={(e) => { e.preventDefault(); keysRef.current.add('w') }}
              onPointerUp={() => keysRef.current.delete('w')}
              onPointerLeave={() => keysRef.current.delete('w')}
              onPointerCancel={() => keysRef.current.delete('w')}
            >↑</button>
            <button type="button" className="mr-dpad-btn mr-dpad-left" aria-label="Move left"
              onPointerDown={(e) => { e.preventDefault(); keysRef.current.add('a') }}
              onPointerUp={() => keysRef.current.delete('a')}
              onPointerLeave={() => keysRef.current.delete('a')}
              onPointerCancel={() => keysRef.current.delete('a')}
            >←</button>
            <button type="button" className="mr-dpad-btn mr-dpad-down" aria-label="Move down"
              onPointerDown={(e) => { e.preventDefault(); keysRef.current.add('s') }}
              onPointerUp={() => keysRef.current.delete('s')}
              onPointerLeave={() => keysRef.current.delete('s')}
              onPointerCancel={() => keysRef.current.delete('s')}
            >↓</button>
            <button type="button" className="mr-dpad-btn mr-dpad-right" aria-label="Move right"
              onPointerDown={(e) => { e.preventDefault(); keysRef.current.add('d') }}
              onPointerUp={() => keysRef.current.delete('d')}
              onPointerLeave={() => keysRef.current.delete('d')}
              onPointerCancel={() => keysRef.current.delete('d')}
            >→</button>
          </div>
          <button
            type="button"
            className="mr-action"
            onClick={() => interact(nearby)}
            aria-label="Interact"
          >
            <span>A</span>
            <small>act</small>
          </button>
        </div>

        {active && <Dialogue character={active} onClose={closeDialogue} />}

        {puzzleOpen && (
          <PuzzleOverlay scene={scene} onSolve={solveRoom} onClose={closePuzzle} />
        )}

        {!started && (
          <div className="mr-intro">
            <div className="mr-intro-card">
              <p className="mr-intro-kicker">access granted // fsociety</p>
              <h2 className="mr-intro-title">Hello Friend</h2>
              <p className="mr-intro-sub">
                Six rooms. Six locks. Move with WASD or the arrow keys, press E
                to interact, and solve each room to open the next door.
              </p>
              <div className="mr-key-guide" aria-hidden="true">
                <span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> move</span>
                <span><kbd>E</kbd> talk / use</span>
              </div>
              <p className="mr-intro-mobile">On a phone, use the D-pad and A button.</p>
              <div className="mr-intro-actions">
                <button type="button" className="mr-begin" onClick={begin}>
                  begin
                </button>
                <button type="button" className="mr-exit mr-exit--large" onClick={onExit}>
                  leave
                </button>
              </div>
            </div>
          </div>
        )}

        {complete && (
          <div className="mr-intro mr-complete" role="dialog" aria-labelledby="mr-complete-title">
            <div className="mr-intro-card">
              <p className="mr-intro-kicker">signal assembled</p>
              <h2 className="mr-intro-title" id="mr-complete-title">
                Bonsoir, friend
              </h2>
              <p className="mr-intro-sub">
                You left every door open. You spoke to {found} of{' '}
                {REQUIRED_CHARACTERS.length} people.
              </p>
              <div className="mr-complete-actions">
                <button type="button" className="mr-begin" onClick={() => setComplete(false)}>
                  keep exploring
                </button>
                <button type="button" className="mr-exit mr-exit--large" onClick={onExit}>
                  leave
                </button>
              </div>
            </div>
          </div>
        )}

        {transitioning && <MatrixTransition />}
      </div>
    </section>
  )
}
