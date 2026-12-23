"use client"

import { useLoader } from "@react-three/fiber"
import { TextureLoader } from "three"
import type { ThreeEvent } from "@react-three/fiber"
import { BALLS, radiusForLevel, type BallState } from "./ball-config"

type BallMeshProps = {
  ball: BallState
  onPointerDown: (event: ThreeEvent<PointerEvent>) => void
}

type GameSceneProps = {
  balls: BallState[]
  onDrop: (x: number) => void
}

function BallMesh({ ball, onPointerDown }: BallMeshProps) {
  const kind = BALLS[ball.level]
  const texture = useLoader(TextureLoader, kind.asset)
  const radius = radiusForLevel(ball.level)

  return (
    <group position={[ball.x, ball.y, 0.2]}>
      <mesh position={[0, -radius * 0.12, -0.08]} scale={[radius * 2.2, radius * 0.55, 1]}>
        <circleGeometry args={[0.5, 32]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.2} depthWrite={false} />
      </mesh>
      <mesh scale={[radius * 2.18, radius * 2.18, 1]} onPointerDown={onPointerDown}>
        <circleGeometry args={[0.5, 64]} />
        <meshBasicMaterial map={texture} transparent toneMapped={false} />
      </mesh>
      <mesh scale={[radius * 2.22, radius * 2.22, 1]}>
        <ringGeometry args={[0.47, 0.5, 64]} />
        <meshBasicMaterial color={kind.color} transparent opacity={0.16} depthWrite={false} toneMapped={false} />
      </mesh>
    </group>
  )
}

function BoardInput({ onDrop }: { onDrop: (x: number) => void }) {
  const handlePointerDown = (event: ThreeEvent<PointerEvent>) => {
    event.stopPropagation()
    onDrop(event.point.x)
  }

  return (
    <mesh position={[0, 0, -0.5]} onPointerDown={handlePointerDown}>
      <planeGeometry args={[11, 10]} />
      <meshBasicMaterial transparent opacity={0} depthWrite={false} />
    </mesh>
  )
}

export function GameScene({ balls, onDrop }: GameSceneProps) {
  return (
    <>
      <ambientLight intensity={1} />
      <BoardInput onDrop={onDrop} />
      {balls.map((ball) => (
        <BallMesh key={ball.id} ball={ball} onPointerDown={(event) => event.stopPropagation()} />
      ))}
    </>
  )
}
