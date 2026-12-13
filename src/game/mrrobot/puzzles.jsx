import { useCallback, useEffect, useRef, useState } from 'react'

function PuzzleClock({ hour, minute }) {
  const hourAngle = ((hour % 12) + minute / 60) * 30 - 90
  const minuteAngle = minute * 6 - 90
  const hand = (angle, length) => ({
    x: 100 + Math.cos((angle * Math.PI) / 180) * length,
    y: 100 + Math.sin((angle * Math.PI) / 180) * length,
  })
  const h = hand(hourAngle, 38)
  const m = hand(minuteAngle, 62)
  return (
    <svg className="mr-puzzle-clock" viewBox="0 0 200 200" aria-hidden="true">
      <circle cx="100" cy="100" r="94" fill="#211015" stroke="#d2a75e" strokeWidth="4" />
      <circle cx="100" cy="100" r="82" fill="#eadfc7" stroke="#8b6135" strokeWidth="2" />
      {Array.from({ length: 12 }, (_, i) => {
        const a = (i * 30 * Math.PI) / 180
        const outer = 77
        const inner = i % 3 === 0 ? 64 : 71
        return (
          <line
            key={i}
            x1={100 + Math.cos(a) * outer}
            y1={100 + Math.sin(a) * outer}
            x2={100 + Math.cos(a) * inner}
            y2={100 + Math.sin(a) * inner}
            stroke="#47362a"
            strokeWidth={i % 3 === 0 ? 4 : 2}
          />
        )
      })}
      <line x1="100" y1="100" x2={h.x} y2={h.y} stroke="#2a1a18" strokeWidth="6" strokeLinecap="square" />
      <line x1="100" y1="100" x2={m.x} y2={m.y} stroke="#2a1a18" strokeWidth="3" strokeLinecap="square" />
      <rect x="96" y="96" width="8" height="8" fill="#2a1a18" />
    </svg>
  )
}

function Breakers({ data, onSolve, disabled }) {
  const [on, setOn] = useState(() => [...data.initial])

  const toggle = (index) => {
    if (disabled) return
    const next = [...on]
    next[index] = next[index] ? 0 : 1
    next[(index + 1) % next.length] = next[(index + 1) % next.length] ? 0 : 1
    setOn(next)
    if (next.every(Boolean)) onSolve()
  }

  return (
    <div className="mr-breakers">
      <div className="mr-breaker-row">
        {on.map((value, index) => (
          <button
            key={index}
            type="button"
            className={`mr-breaker${value ? ' is-on' : ''}`}
            onClick={() => toggle(index)}
            disabled={disabled}
            aria-pressed={!!value}
            aria-label={`Breaker ${index + 1}, ${value ? 'on' : 'off'}`}
          >
            <span className="mr-breaker-slot" />
            <span className="mr-breaker-lever" />
            <span className="mr-breaker-id">0{index + 1}</span>
            <span className="mr-breaker-state">{value ? 'ON' : 'OFF'}</span>
          </button>
        ))}
      </div>
      <p className="mr-puzzle-readout">
        {on.filter(Boolean).length} / {on.length} circuits live
      </p>
    </div>
  )
}

function scoreGuess(guess, secret) {
  let exact = 0
  const secretLeft = {}
  const guessLeft = {}
  for (let i = 0; i < secret.length; i++) {
    if (guess[i] === secret[i]) exact += 1
    else {
      secretLeft[secret[i]] = (secretLeft[secret[i]] || 0) + 1
      guessLeft[guess[i]] = (guessLeft[guess[i]] || 0) + 1
    }
  }
  let close = 0
  for (const digit of Object.keys(guessLeft)) {
    close += Math.min(guessLeft[digit], secretLeft[digit] || 0)
  }
  return { exact, close }
}

function Elevator({ data, onSolve, disabled }) {
  const [code, setCode] = useState('')
  const [history, setHistory] = useState([])
  const [notice, setNotice] = useState('')
  const codeRef = useRef(null)
  const allowed = new Set(data.digits)

  useEffect(() => {
    codeRef.current?.focus()
  }, [])

  const submit = () => {
    if (disabled) return
    if (code.length !== data.length) {
      setNotice(`ENTER ${data.length} DIGITS`)
      return
    }
    if (code === data.secret) {
      onSolve()
      return
    }
    setHistory((current) => [
      ...current,
      { value: code, ...scoreGuess(code, data.secret) },
    ])
    setCode('')
    setNotice('')
    codeRef.current?.focus()
  }

  const handleCodeKeyDown = (event) => {
    if (disabled) return
    if (event.key === 'Enter') {
      event.preventDefault()
      submit()
      return
    }
    if (event.key === 'Backspace') {
      event.preventDefault()
      setCode((current) => current.slice(0, -1))
      setNotice('')
      return
    }
    if (!allowed.has(event.key)) return
    event.preventDefault()
    setCode((current) => (
      current.length < data.length ? `${current}${event.key}` : current
    ))
    setNotice('')
  }

  const type = (key) => {
    if (disabled) return
    if (key === 'clear') {
      setCode('')
      setNotice('')
      codeRef.current?.focus()
    } else if (key === 'enter') {
      submit()
    } else if (code.length < data.length) {
      setCode((current) => `${current}${key}`)
      setNotice('')
      codeRef.current?.focus()
    }
  }

  const recentHistory = history.slice(-5)
  const firstGuessNumber = history.length - recentHistory.length + 1

  return (
    <div className="mr-elevator mr-codebreaker">
      <div className="mr-elevator-display">
        <span className="mr-elevator-label">
          EXECUTIVE OVERRIDE // {data.length} DIGITS
        </span>
        <div
          ref={codeRef}
          className="mr-elevator-input"
          role="textbox"
          aria-label="Elevator override code"
          tabIndex={disabled ? -1 : 0}
          onKeyDown={handleCodeKeyDown}
        >
          {code}
        </div>
        <span className="mr-elevator-slots" aria-hidden="true">
          {Array.from({ length: data.length }, (_, i) => (
            <span key={i} className={i < code.length ? 'is-filled' : ''} />
          ))}
        </span>
      </div>

      <div className="mr-keypad">
        {[...data.digits, 'clear', 'enter'].map((key) => (
          <button
            key={key}
            type="button"
            className={`mr-key${key === 'enter' ? ' is-enter' : ''}${key === 'clear' ? ' is-clear' : ''}`}
            onClick={() => type(key)}
            disabled={disabled}
            aria-label={key === 'clear' ? 'Clear code' : key === 'enter' ? 'Submit guess' : `Digit ${key}`}
          >
            {key === 'clear' ? 'C' : key === 'enter' ? '↵' : key}
          </button>
        ))}
      </div>

      <div className="mr-code-legend" aria-label="Guess feedback">
        <span><b>●</b> right place</span>
        <span><b>○</b> right digit</span>
      </div>

      {recentHistory.length > 0 && (
        <div className="mr-code-history">
          {recentHistory.map((entry, index) => (
            <div className="mr-code-row" key={`${entry.value}-${firstGuessNumber + index}`}>
              <span className="mr-code-index">{String(firstGuessNumber + index).padStart(2, '0')}</span>
              <span className="mr-code-guess">{entry.value}</span>
              <span className="mr-code-feedback">
                <b>● {entry.exact}</b>
                <span>○ {entry.close}</span>
              </span>
            </div>
          ))}
        </div>
      )}

      {notice && <p className="mr-puzzle-error">{notice}</p>}
      <p className="mr-code-status">
        {history.length === 0
          ? 'No guesses yet.'
          : `${history.length} ${history.length === 1 ? 'guess' : 'guesses'} logged.`}
      </p>
    </div>
  )
}

function Honeypot({ data, onSolve, disabled }) {
  const [nodes, setNodes] = useState(() => [...data.initial])
  const [last, setLast] = useState(-1)
  const size = data.size || 3

  const toggle = (index) => {
    if (disabled) return
    const next = [...nodes]
    const row = Math.floor(index / size)
    const col = index % size
    const flip = (r, c) => {
      if (r >= 0 && r < size && c >= 0 && c < size) {
        const i = r * size + c
        next[i] = next[i] ? 0 : 1
      }
    }
    flip(row, col)
    flip(row - 1, col)
    flip(row + 1, col)
    flip(row, col - 1)
    flip(row, col + 1)
    setNodes(next)
    setLast(index)
    if (next.every(Boolean)) onSolve()
  }

  return (
    <div className="mr-honeypot">
      <div
        className="mr-honeypot-grid"
        style={{ '--node-cols': size }}
        role="group"
        aria-label="Honeypot nodes"
      >
        {nodes.map((value, index) => (
          <button
            key={index}
            type="button"
            className={`mr-node${value ? ' is-on' : ''}${last === index ? ' is-last' : ''}`}
            onClick={() => toggle(index)}
            disabled={disabled}
            aria-pressed={!!value}
            aria-label={`Node ${index + 1}, ${value ? 'clean' : 'infected'}`}
          >
            <span className="mr-node-led" />
            <span className="mr-node-id">{String(index + 1).padStart(2, '0')}</span>
          </button>
        ))}
      </div>
      <p className="mr-puzzle-readout">
        {nodes.filter(Boolean).length} / {nodes.length} nodes clean
      </p>
    </div>
  )
}

function equationTotal(numbers, operators) {
  let total = 0
  let term = numbers[0]
  operators.forEach((operator, index) => {
    if (operator === '×') {
      term *= numbers[index + 1]
    } else {
      total += term
      term = numbers[index + 1]
    }
  })
  return total + term
}

function Equation({ data, onSolve, disabled }) {
  const [operators, setOperators] = useState(() => [...data.operators])
  const total = equationTotal(data.numbers, operators)

  const toggle = (index) => {
    if (disabled) return
    const next = [...operators]
    next[index] = next[index] === '+' ? '×' : '+'
    setOperators(next)
    if (equationTotal(data.numbers, next) === data.target) onSolve()
  }

  return (
    <div className="mr-equation">
      <div className="mr-equation-row" role="group" aria-label="Coolant equation">
        {data.numbers.map((number, index) => (
          <span className="mr-equation-cell" key={`${number}-${index}`}>
            <span className="mr-equation-number">{number}</span>
            {index < operators.length && (
              <button
                type="button"
                className={`mr-equation-op${operators[index] === '×' ? ' is-multiply' : ''}`}
                onClick={() => toggle(index)}
                disabled={disabled}
                aria-label={`Operator ${index + 1}: ${operators[index] === '+' ? 'plus' : 'multiply'}`}
              >
                {operators[index]}
              </button>
            )}
          </span>
        ))}
      </div>
      <div className="mr-equation-result">
        <span>RESULT</span>
        <strong>{String(total).padStart(2, '0')} BAR</strong>
        <span>TARGET {data.target}</span>
      </div>
    </div>
  )
}

function Clock({ data, onSolve, disabled }) {
  const [times, setTimes] = useState(() => [...data.initial])

  const synchronized = times[0] === times[1] && times[1] === times[2]
  const labels = ['I', 'II', 'III']

  const advance = (index) => {
    if (disabled) return
    setTimes((current) =>
      current.map((hour, clock) => (hour + data.increments[index][clock]) % 12),
    )
  }

  useEffect(() => {
    if (disabled || !synchronized) return
    onSolve()
  }, [disabled, onSolve, synchronized])

  useEffect(() => {
    const onKey = (e) => {
      const index = Number(e.key) - 1
      if (index >= 0 && index < 3) {
        e.preventDefault()
        advance(index)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className="mr-clock-puzzle mr-clock-wall">
      <div className="mr-clock-bank">
        {times.map((hour, index) => (
          <div className="mr-wall-clock" key={index}>
            <div className="mr-wall-clock-face">
              <PuzzleClock hour={hour} minute={0} />
              <span className="mr-wall-clock-label">{labels[index]}</span>
            </div>
            <span className="mr-wall-clock-time">
              {String(hour === 0 ? 12 : hour).padStart(2, '0')}:00
            </span>
            <button
              type="button"
              className="mr-clock-nudge"
              onClick={() => advance(index)}
              disabled={disabled}
              aria-label={`Advance clock ${labels[index]} one hour`}
            >
              +1 H
            </button>
          </div>
        ))}
      </div>
      <div className="mr-clock-sync-row">
        <span className={`mr-clock-target${synchronized ? ' is-synced' : ''}`}>
          {synchronized ? 'SYNCHRONIZED' : 'ALL THREE MUST MATCH'}
        </span>
      </div>
    </div>
  )
}

function Cracker({ data, onSolve, disabled }) {
  const [tries, setTries] = useState([])
  const [cracked, setCracked] = useState(false)
  const secret = data.secret.toUpperCase()

  const attempt = (word) => {
    if (disabled || cracked) return
    const score = word.split('').filter((letter, index) => letter === secret[index]).length
    setTries((current) => [...current, { word, score }])
    if (word === secret) {
      setCracked(true)
      onSolve()
    }
  }

  const recent = tries.slice(-5)

  return (
    <div className="mr-cracker">
      <div className="mr-cracker-screen">
        <div className="mr-cracker-bar">
          <span>root@fsociety</span>
          <span>TRACE {String(tries.length).padStart(2, '0')}</span>
        </div>
        <p className="mr-cracker-line">$ ./crack --target fsociety</p>
        <p className="mr-cracker-line">
          LOADING DICTIONARY .......... {data.candidates.length} KEYS
        </p>
        <p className="mr-cracker-line mr-cracker-line--accent">
          {cracked ? 'ACCESS GRANTED // WELCOME HOME' : 'SELECT A PASSWORD'}
        </p>
        <div className="mr-cracker-log" aria-live="polite">
          {recent.length === 0 ? (
            <p className="mr-cracker-log-line is-dim">NO ATTEMPTS LOGGED</p>
          ) : (
            recent.map((entry, index) => (
              <p className="mr-cracker-log-line" key={`${entry.word}-${index}`}>
                <span>TRY {entry.word}</span>
                <span className={entry.score === secret.length ? 'is-ok' : ''}>
                  LIKENESS {entry.score}/{secret.length}
                </span>
              </p>
            ))
          )}
        </div>
      </div>
      <div className="mr-cracker-keys" role="group" aria-label="Password candidates">
        {data.candidates.map((word) => (
          <button
            key={word}
            type="button"
            className="mr-cracker-key"
            onClick={() => attempt(word)}
            disabled={disabled || cracked}
            aria-label={`Try password ${word}`}
          >
            {word}
          </button>
        ))}
      </div>
      <p className="mr-puzzle-note">LIKENESS = EXACT POSITIONS</p>
    </div>
  )
}

const BODIES = {
  breakers: Breakers,
  elevator: Elevator,
  honeypot: Honeypot,
  equation: Equation,
  clock: Clock,
  cracker: Cracker,
}

export function PuzzleOverlay({ scene, onSolve, onClose }) {
  const [solved, setSolved] = useState(false)
  const solvedRef = useRef(false)
  const closeTimer = useRef(0)
  const puzzle = scene.puzzle
  const Body = BODIES[puzzle.kind]

  const solve = useCallback(() => {
    if (solvedRef.current) return
    solvedRef.current = true
    setSolved(true)
    onSolve()
  }, [onSolve])

  useEffect(() => {
    if (!solved) return undefined
    closeTimer.current = setTimeout(onClose, 1500)
    return () => clearTimeout(closeTimer.current)
  }, [solved, onClose])

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <div className="mr-puzzle-backdrop">
      <div
        className="mr-puzzle"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mr-puzzle-title"
      >
        <div className="mr-puzzle-head">
          <div>
            <p className="mr-puzzle-kicker">
              room {scene.chapter} // lock {puzzle.kind}
            </p>
            <h2 className="mr-puzzle-title" id="mr-puzzle-title">
              {puzzle.title}
            </h2>
          </div>
          <button type="button" className="mr-puzzle-close" onClick={onClose}>
            esc
          </button>
        </div>
        <p className="mr-puzzle-objective">{scene.objective}</p>
        <div className="mr-puzzle-body">
          {Body ? (
            <Body data={puzzle} onSolve={solve} disabled={solved} />
          ) : (
            <p>Nothing here.</p>
          )}
        </div>
        {solved && (
          <div className="mr-puzzle-unlock" role="status">
            <strong>LOCK BYPASSED</strong>
            <span>the next door is open</span>
          </div>
        )}
        <div className="mr-puzzle-foot">
          <span>esc — leave</span>
          <span>{scene.title}</span>
        </div>
      </div>
    </div>
  )
}
