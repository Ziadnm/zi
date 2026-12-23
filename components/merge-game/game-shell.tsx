"use client"

import { Suspense, useEffect, useMemo, useRef, useState, type CSSProperties } from "react"
import { Canvas } from "@react-three/fiber"
import { CircleHelp, RotateCcw, Volume2, VolumeX } from "lucide-react"
import { BALLS, MAX_LEVEL, STARTING_LEVELS, radiusForLevel, type BallState } from "./ball-config"
import { GameScene } from "./game-scene"
import { MAPS } from "./map-config"

const BOARD_BOTTOM = -3.95
const BOARD_LEFT = -4.65
const BOARD_RIGHT = 4.65
const BOARD_TOP = 3.7

function randomStartingLevel() {
  return STARTING_LEVELS[Math.floor(Math.random() * STARTING_LEVELS.length)]
}

function makeStartingBalls(): BallState[] {
  return []
}

export function GameShell() {
  const [balls, setBalls] = useState<BallState[]>(makeStartingBalls)
  const [nextLevel, setNextLevel] = useState(randomStartingLevel)
  const [score, setScore] = useState(0)
  const [bestScore, setBestScore] = useState(0)
  const [highestLevel, setHighestLevel] = useState(0)
  const [gameOver, setGameOver] = useState(false)
  const [soundOn, setSoundOn] = useState(true)
  const [selectedMapIndex, setSelectedMapIndex] = useState(0)
  const ballsRef = useRef<BallState[]>([])
  const nextId = useRef(1)
  const lastDropAt = useRef(0)
  const dangerSince = useRef<number | null>(null)

  useEffect(() => {
    const storedBest = window.localStorage.getItem("orbis-best-score")
    if (storedBest) setBestScore(Number(storedBest))
  }, [])

  useEffect(() => {
    if (score > bestScore) {
      setBestScore(score)
      window.localStorage.setItem("orbis-best-score", String(score))
    }
  }, [bestScore, score])

  useEffect(() => {
    ballsRef.current = balls
  }, [balls])

  useEffect(() => {
    let frame = 0
    let lastTime = performance.now()

    const tick = (time: number) => {
      const delta = Math.min((time - lastTime) / 1000, 0.035)
      lastTime = time

      if (!gameOver && ballsRef.current.length > 0) {
        const moved = ballsRef.current.map((ball) => {
          const radius = radiusForLevel(ball.level)
          let vx = ball.vx * Math.pow(0.992, delta * 60)
          let vy = ball.vy - 12.8 * delta
          let x = ball.x + vx * delta
          let y = ball.y + vy * delta

          if (x < BOARD_LEFT + radius) {
            x = BOARD_LEFT + radius
            vx = Math.abs(vx) * 0.56
          } else if (x > BOARD_RIGHT - radius) {
            x = BOARD_RIGHT - radius
            vx = -Math.abs(vx) * 0.56
          }

          if (y < BOARD_BOTTOM + radius) {
            y = BOARD_BOTTOM + radius
            if (Math.abs(vy) > 0.35) vy = Math.abs(vy) * 0.29
            else vy = 0
            vx *= 0.88
          }

          return { ...ball, x, y, vx, vy }
        })

        const mergedIds = new Set<number>()
        const additions: BallState[] = []
        let points = 0
        let newHighest = highestLevel

        for (let first = 0; first < moved.length; first += 1) {
          for (let second = first + 1; second < moved.length; second += 1) {
            const left = moved[first]
            const right = moved[second]
            if (mergedIds.has(left.id) || mergedIds.has(right.id)) continue

            const dx = right.x - left.x
            const dy = right.y - left.y
            const distance = Math.sqrt(dx * dx + dy * dy)
            const minimumDistance = radiusForLevel(left.level) + radiusForLevel(right.level)
            if (distance >= minimumDistance) continue

            if (left.level === right.level && left.level < MAX_LEVEL) {
              const mergedLevel = left.level + 1
              mergedIds.add(left.id)
              mergedIds.add(right.id)
              const weight = radiusForLevel(right.level) / minimumDistance
              additions.push({
                id: nextId.current++,
                level: mergedLevel,
                x: left.x + dx * weight,
                y: Math.max(left.y, right.y),
                vx: (left.vx + right.vx) * 0.5,
                vy: Math.max(left.vy, right.vy) + 2.4,
              })
              points += BALLS[mergedLevel].score
              newHighest = Math.max(newHighest, mergedLevel)
            } else {
              const normalX = distance === 0 ? 1 : dx / distance
              const normalY = distance === 0 ? 0 : dy / distance
              const overlap = (minimumDistance - Math.max(distance, 0.001)) * 0.5
              left.x -= normalX * overlap
              left.y -= normalY * overlap
              right.x += normalX * overlap
              right.y += normalY * overlap
              const relativeVelocity = (right.vx - left.vx) * normalX + (right.vy - left.vy) * normalY
              if (relativeVelocity < 0) {
                left.vx += relativeVelocity * normalX * 0.38
                left.vy += relativeVelocity * normalY * 0.38
                right.vx -= relativeVelocity * normalX * 0.38
                right.vy -= relativeVelocity * normalY * 0.38
              }
            }
          }
        }

        const resolved = moved.filter((ball) => !mergedIds.has(ball.id)).concat(additions)
        ballsRef.current = resolved
        setBalls(resolved)
        if (points > 0) setScore((current) => current + points)
        if (newHighest !== highestLevel) setHighestLevel(newHighest)

        const touchingCeiling = resolved.some((ball) => ball.y > BOARD_TOP && Math.abs(ball.vy) < 0.45)
        if (touchingCeiling) {
          dangerSince.current ??= time
          if (time - dangerSince.current > 1800) setGameOver(true)
        } else {
          dangerSince.current = null
        }
      }

      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [gameOver, highestLevel])

  const dropBall = (x: number) => {
    const now = performance.now()
    if (gameOver || now - lastDropAt.current < 260) return
    lastDropAt.current = now
    const radius = radiusForLevel(nextLevel)
    const safeX = Math.max(BOARD_LEFT + radius, Math.min(BOARD_RIGHT - radius, x))
    const dropped: BallState = {
      id: nextId.current++,
      level: nextLevel,
      x: safeX,
      y: BOARD_TOP + 1.0,
      vx: (Math.random() - 0.5) * 1.2,
      vy: -0.6,
    }
    const updated = [...ballsRef.current, dropped]
    ballsRef.current = updated
    setBalls(updated)
    setNextLevel(randomStartingLevel)
  }

  const restart = () => {
    ballsRef.current = []
    setBalls([])
    setNextLevel(randomStartingLevel())
    setScore(0)
    setHighestLevel(0)
    setGameOver(false)
    dangerSince.current = null
  }

  const progress = Math.round((highestLevel / MAX_LEVEL) * 100)
  const nextBall = BALLS[nextLevel]
  const selectedMap = MAPS[selectedMapIndex]
  const status = highestLevel === MAX_LEVEL ? "MASTER BALL FORMED" : gameOver ? "BOARD PAUSED" : "SYSTEM ONLINE"
  const levelRows = useMemo(() => BALLS.map((ball) => ({ ...ball, unlocked: ball.level <= highestLevel })), [highestLevel])

  return (
    <main className="game-page">
      <div className="game-shell">
        <header className="topbar">
          <div className="brand-lockup">
            <div className="brand-mark">O</div>
            <div className="brand-name">ORBIS</div>
            <div className="brand-subtitle">merge the impossible</div>
          </div>
          <div className="topbar-meta">
            <div className="status-pill"><span className="status-dot" />{status}</div>
            <button className="icon-button" onClick={() => setSoundOn((current) => !current)} aria-label={soundOn ? "Mute sound" : "Turn sound on"}>
              {soundOn ? <Volume2 size={15} strokeWidth={1.6} /> : <VolumeX size={15} strokeWidth={1.6} />}
            </button>
            <button className="icon-button" onClick={restart} aria-label="Restart game"><RotateCcw size={15} strokeWidth={1.6} /></button>
          </div>
        </header>

        <section className="play-zone">
          <div className="game-heading">
            <div><p className="eyebrow">Sequence 01 / Physics lab</p><h1>Build the orbit.</h1></div>
            <div className="heading-note">Drop two identical orbs together to unlock the next signal.</div>
          </div>

          <div className="board-wrap" style={{ "--arena-image": `url(${selectedMap.asset})` } as CSSProperties}>
            <div className="board-hud score-box"><div className="score-label">Current score</div><div className="score-value">{score.toLocaleString()}<span>pts</span></div></div>
            <div className="board-hud next-box"><div className="next-copy"><div className="next-label">Next signal</div><div className="next-level">{nextBall.shortName}</div></div><div className="next-preview"><img src={nextBall.asset} alt="Next ball" /></div></div>
            <div className="board-hud drop-guide" />
            <div className="board-hud bottom-hud"><div className="board-caption"><span>●</span>{selectedMap.name}</div><div className="tip">Click anywhere to drop</div></div>

            <Canvas className="board-canvas" orthographic camera={{ position: [0, 0, 10], zoom: 64, near: 0.1, far: 100 }} dpr={[1, 2]}>
              <Suspense fallback={null}><GameScene balls={balls} onDrop={dropBall} /></Suspense>
            </Canvas>

            {gameOver && <div className="game-over-panel"><div className="game-over-card"><div className="eyebrow">Signal interference</div><h2>Orbit is full.</h2><p>Your stack reached the safe ceiling. Reset the board and find a cleaner path to the crown.</p><button className="primary-button" onClick={restart}>Reset orbit</button></div></div>}
          </div>
        </section>

        <aside className="side-panel">
          <section className="side-card map-card">
            <div className="side-card-header"><h2>Choose arena</h2><span>{selectedMap.subtitle}</span></div>
            <div className="map-options">
              {MAPS.map((map, index) => (
                <button
                  className={`map-option ${index === selectedMapIndex ? "selected" : ""}`}
                  key={map.id}
                  onClick={() => setSelectedMapIndex(index)}
                  aria-label={`Select ${map.name}`}
                  aria-pressed={index === selectedMapIndex}
                  style={{ "--map-accent": map.accent, backgroundImage: `linear-gradient(180deg, rgba(6, 12, 13, 0.02), rgba(6, 12, 13, 0.62)), url(${map.asset})` } as CSSProperties}
                >
                  <span>{map.name}</span>
                </button>
              ))}
            </div>
          </section>
          <section className="side-card">
            <div className="side-card-header"><h2>Orbital sequence</h2><span>{highestLevel + 1}/7</span></div>
            <div className="level-list">
              {levelRows.map((ball) => <div className={`level-row ${ball.unlocked ? "active" : "locked"}`} key={ball.level}><span className="level-number">0{ball.level + 1}</span><span className="level-orb"><img src={ball.asset} alt="" /></span><span>{ball.shortName}</span>{ball.level <= highestLevel && <span className="level-check">+</span>}</div>)}
            </div>
            <div className="progress-track"><div className="progress-fill" style={{ width: `${Math.max(7, progress)}%` }} /></div>
            <div className="progress-note"><span>Progress</span><span>{progress}%</span></div>
          </section>

          <section className="side-card">
            <div className="side-card-header"><h2>Run telemetry</h2><span>LIVE</span></div>
            <div className="stats-grid">
              <div><div className="stat-label">Best score</div><div className="stat-value gold">{bestScore.toLocaleString()}</div></div>
              <div><div className="stat-label">Peak stage</div><div className="stat-value">{highestLevel + 1} <span style={{ color: BALLS[highestLevel].color, fontSize: 11 }}>/ 7</span></div></div>
              <div><div className="stat-label">Gravity</div><div className="stat-value">12.8</div></div>
              <div><div className="stat-label">Integrity</div><div className="stat-value" style={{ color: "var(--green)" }}>100%</div></div>
            </div>
          </section>

          <div className="legend"><span className="legend-signal" /><span className="legend-label">All systems nominal</span><CircleHelp size={13} color="var(--muted)" strokeWidth={1.5} /></div>
        </aside>
      </div>
    </main>
  )
}
