import { useState } from 'react'
import MrRobotGame from '../game/mrrobot/MrRobotGame'

const VALID_ANSWERS = new Set(['robot', 'a robot'])

export default function SurprisePage({ solved, playing, onSolve, onEnter, onExit }) {
  const [value, setValue] = useState('')
  const [wrong, setWrong] = useState(false)
  const [attempts, setAttempts] = useState(0)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (VALID_ANSWERS.has(value.trim().toLowerCase())) {
      setWrong(false)
      onSolve()
    } else {
      setWrong(true)
      setAttempts((a) => a + 1)
    }
  }

  if (playing) return <MrRobotGame onExit={onExit} />

  return (
    <section className="panel surprise">
      <h1>{solved ? 'Correct' : "Answer this riddle"}</h1>
      {solved ? (
        <div className="riddle-solved">
          <p>The signal is live. The game is on this page, ready when you are.</p>
          <button className="riddle-submit riddle-enter" type="button" onClick={onEnter}>
            Enter the game
          </button>
        </div>
      ) : (
        <>
          <p className="riddle">
            People say I have a heart but I'm hollow inside, I'm built from a
            hundred little parts and not one of them has a mind, what am I?
          </p>
          <form className="riddle-form" onSubmit={handleSubmit}>
            <input
              className="riddle-input"
              type="text"
              value={value}
              placeholder="Type your answer"
              autoFocus
              onChange={(e) => {
                setValue(e.target.value)
                setWrong(false)
              }}
            />
            <button className="riddle-submit" type="submit">
              Unlock
            </button>
          </form>
          {wrong && <p className="riddle-feedback">Not quite — try again.</p>}
          {attempts >= 3 && (
            <p className="riddle-hint">Hint: The answer can be clicked, and is written somewhere on this site.</p>
          )}
        </>
      )}
    </section>
  )
}
