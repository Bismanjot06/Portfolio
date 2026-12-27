import { useRef, useMemo, useEffect, useState } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { Html } from '@react-three/drei'
import * as THREE from 'three'
import { useMousePosition } from '../../hooks/useMousePosition'
import { sound } from '../../utils/audio'

/* ── Live Animated Monitor Screen Canvas ───────────────────────── */
function useCodeTexture() {
  const canvasRef = useMemo(() => {
    const canvas = document.createElement('canvas')
    canvas.width = 1024
    canvas.height = 640
    return canvas
  }, [])

  const texture = useMemo(() => {
    const tex = new THREE.CanvasTexture(canvasRef)
    tex.colorSpace = THREE.SRGBColorSpace
    return tex
  }, [canvasRef])

  useEffect(() => {
    const ctx = canvasRef.getContext('2d')
    let frame = 0
    let animId

    const render = () => {
      frame++
      // Screen background
      ctx.fillStyle = '#141419'
      ctx.fillRect(0, 0, 1024, 640)

      // Window bar
      ctx.fillStyle = '#1e1e24'
      ctx.fillRect(0, 0, 1024, 48)

      // Window dots
      ctx.fillStyle = '#92140c'
      ctx.beginPath()
      ctx.arc(32, 24, 6, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = '#d48a37'
      ctx.beginPath()
      ctx.arc(54, 24, 6, 0, Math.PI * 2)
      ctx.fill()

      ctx.fillStyle = '#2bb673'
      ctx.beginPath()
      ctx.arc(76, 24, 6, 0, Math.PI * 2)
      ctx.fill()

      // Header title
      ctx.fillStyle = '#888888'
      ctx.font = '16px monospace'
      ctx.fillText('bismanjot-workspace // telemetry.engine.ts', 110, 30)

      // Terminal content
      ctx.font = '19px monospace'
      const lines = [
        { text: '// BISMANJOT SINGH — SYSTEM ONLINE 2026', color: '#666677' },
        { text: 'import { Telemetry, CreativeCore } from "@bisman/studio";', color: '#d48a37' },
        { text: '', color: '' },
        { text: 'const portfolio = new CreativeCore({', color: '#fff8f0' },
        { text: '  engineer: "Bismanjot Singh",', color: '#92140c' },
        { text: '  domains: ["Web3D", "F1 Telemetry", "AI", "Audio DSP"],', color: '#2bb673' },
        { text: '  fps: 60.0, latency: "0.4ms", status: "READY"', color: '#fff8f0' },
        { text: '});', color: '#fff8f0' },
        { text: '', color: '' },
        { text: `[TELEMETRY] SECTOR 1 DELTA: -0.042s // RPM: ${(11200 + Math.sin(frame * 0.08) * 800).toFixed(0)}`, color: '#92140c' },
        { text: `[STATUS] SHADERS COMPILED • BUFFER ACTIVE • WEBGL2 OK`, color: '#2bb673' },
      ]

      let y = 90
      lines.forEach((l) => {
        if (l.text) {
          ctx.fillStyle = l.color
          ctx.fillText(l.text, 40, y)
        }
        y += 32
      })

      // Animated telemetry sparkline
      ctx.strokeStyle = '#92140c'
      ctx.lineWidth = 2.5
      ctx.beginPath()
      for (let x = 40; x < 980; x += 10) {
        const wave = Math.sin((x + frame * 4) * 0.02) * 22 + Math.cos((x * 0.5 + frame * 2) * 0.03) * 12
        const plotY = 530 + wave
        if (x === 40) ctx.moveTo(x, plotY)
        else ctx.lineTo(x, plotY)
      }
      ctx.stroke()

      // Blinking cursor
      if (Math.floor(frame / 20) % 2 === 0) {
        ctx.fillStyle = '#fff8f0'
        ctx.fillRect(40, 580, 12, 22)
      }

      texture.needsUpdate = true
      animId = requestAnimationFrame(render)
    }

    render()
    return () => cancelAnimationFrame(animId)
  }, [canvasRef, texture])

  return texture
}

/* ── Interactive 3D Desk Objects ────────────────────────────────── */

function Monitor({ position, hovered, setHovered }) {
  const codeTexture = useCodeTexture()
  const isHover = hovered === 'CODE'

  return (
    <group
      position={position}
      onPointerEnter={(e) => { e.stopPropagation(); sound.playHover(); setHovered('CODE') }}
      onPointerLeave={() => setHovered(null)}
    >
      {/* Screen Bezel */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[3.2, 2.0, 0.1]} />
        <meshStandardMaterial color="#1a1a1f" metalness={0.7} roughness={0.3} />
      </mesh>

      {/* Screen Display with live canvas code texture */}
      <mesh position={[0, 0, 0.055]}>
        <boxGeometry args={[3.0, 1.82, 0.01]} />
        <meshBasicMaterial map={codeTexture} toneMapped={false} />
      </mesh>

      {/* Power LED */}
      <mesh position={[1.45, -0.92, 0.055]}>
        <sphereGeometry args={[0.015, 8, 8]} />
        <meshBasicMaterial color="#92140c" />
      </mesh>

      {/* Monitor Arm & Base */}
      <mesh position={[0, -1.2, -0.05]} castShadow>
        <boxGeometry args={[0.18, 0.6, 0.12]} />
        <meshStandardMaterial color="#2a2a30" metalness={0.8} roughness={0.2} />
      </mesh>
      <mesh position={[0, -1.5, 0.1]} receiveShadow castShadow>
        <boxGeometry args={[0.8, 0.04, 0.5]} />
        <meshStandardMaterial color="#222228" metalness={0.8} roughness={0.2} />
      </mesh>

      {isHover && (
        <Html position={[0, 1.3, 0.1]} center>
          <div className="desk-tag">CODE & ARCHITECTURE</div>
        </Html>
      )}
    </group>
  )
}

function Keyboard({ position, hovered, setHovered }) {
  const isHover = hovered === 'KEYS'

  return (
    <group
      position={position}
      onPointerEnter={(e) => { e.stopPropagation(); sound.playHover(); setHovered('KEYS') }}
      onPointerLeave={() => setHovered(null)}
    >
      {/* Keyboard Case */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[2.5, 0.08, 0.85]} />
        <meshStandardMaterial color="#1c1c22" metalness={0.4} roughness={0.6} />
      </mesh>

      {/* Coiled Cable on desk */}
      <mesh position={[0, 0.02, -0.48]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.02, 0.02, 0.8, 16]} />
        <meshStandardMaterial color="#92140c" roughness={0.5} />
      </mesh>

      {/* Keycaps Matrix */}
      {[0, 1, 2, 3].map((row) =>
        Array.from({ length: 13 - (row === 3 ? 4 : 0) }).map((_, col) => {
          const isAccent = (row === 0 && col === 0) || (row === 3 && col === 4)
          return (
            <mesh
              key={`${row}-${col}`}
              position={[
                -1.0 + col * 0.17 + (row === 3 ? 0.35 : 0),
                0.055,
                -0.28 + row * 0.18,
              ]}
              castShadow
            >
              <boxGeometry args={[row === 3 && col === 4 ? 0.65 : 0.14, 0.04, 0.14]} />
              <meshStandardMaterial
                color={isAccent ? '#92140c' : '#f5ece2'}
                metalness={0.1}
                roughness={0.7}
              />
            </mesh>
          )
        })
      )}

      {isHover && (
        <Html position={[0, 0.35, 0]} center>
          <div className="desk-tag">CUSTOM HARDWARE</div>
        </Html>
      )}
    </group>
  )
}

function Mouse({ position, hovered, setHovered }) {
  const isHover = hovered === 'MOUSE'
  return (
    <group
      position={position}
      rotation={[0, -0.05, 0]}
      onPointerEnter={(e) => { e.stopPropagation(); sound.playHover(); setHovered('MOUSE') }}
      onPointerLeave={() => setHovered(null)}
    >
      {/* Mouse Body */}
      <mesh castShadow receiveShadow position={[0, 0.04, 0]}>
        <boxGeometry args={[0.3, 0.07, 0.5]} />
        <meshStandardMaterial color="#1c1c22" roughness={0.4} metalness={0.3} />
      </mesh>
      {/* Scroll wheel */}
      <mesh position={[0, 0.08, -0.1]}>
        <cylinderGeometry args={[0.025, 0.025, 0.04, 16]} rotation={[0, 0, Math.PI / 2]} />
        <meshStandardMaterial color="#92140c" metalness={0.8} roughness={0.2} />
      </mesh>

      {isHover && (
        <Html position={[0, 0.3, 0]} center>
          <div className="desk-tag">INTERACTION</div>
        </Html>
      )}
    </group>
  )
}

function StudioSpeakers({ leftPos, rightPos, hovered, setHovered }) {
  const isHover = hovered === 'SOUND'

  const Speaker = ({ pos, rot }) => (
    <group
      position={pos}
      rotation={rot}
      onPointerEnter={(e) => { e.stopPropagation(); sound.playHover(); setHovered('SOUND') }}
      onPointerLeave={() => setHovered(null)}
    >
      {/* Cabinet */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.65, 1.1, 0.6]} />
        <meshStandardMaterial color="#18181e" metalness={0.3} roughness={0.6} />
      </mesh>
      {/* Woofer */}
      <mesh position={[0, -0.15, 0.31]}>
        <cylinderGeometry args={[0.22, 0.22, 0.04, 32]} rotation={[Math.PI / 2, 0, 0]} />
        <meshStandardMaterial color="#2a2a34" metalness={0.6} roughness={0.4} />
      </mesh>
      {/* Woofer center cap */}
      <mesh position={[0, -0.15, 0.33]}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial color="#92140c" metalness={0.5} roughness={0.3} />
      </mesh>
      {/* Tweeter */}
      <mesh position={[0, 0.32, 0.31]}>
        <cylinderGeometry args={[0.1, 0.1, 0.03, 24]} rotation={[Math.PI / 2, 0, 0]} />
        <meshStandardMaterial color="#92140c" roughness={0.2} metalness={0.8} />
      </mesh>
    </group>
  )

  return (
    <>
      <Speaker pos={leftPos} rot={[0, 0.25, 0]} />
      <Speaker pos={rightPos} rot={[0, -0.25, 0]} />
      {isHover && (
        <Html position={[leftPos[0], leftPos[1] + 0.8, leftPos[2]]} center>
          <div className="desk-tag">AUDIO DSP & RESONIX</div>
        </Html>
      )}
    </>
  )
}

function Camera({ position, hovered, setHovered }) {
  const isHover = hovered === 'CREATE'
  return (
    <group
      position={position}
      rotation={[0, -0.35, 0]}
      onPointerEnter={(e) => { e.stopPropagation(); sound.playHover(); setHovered('CREATE') }}
      onPointerLeave={() => setHovered(null)}
    >
      {/* Camera Body */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.78, 0.48, 0.36]} />
        <meshStandardMaterial color="#1a1a1f" metalness={0.5} roughness={0.5} />
      </mesh>
      {/* Grip strip */}
      <mesh position={[0.32, -0.02, 0.02]}>
        <boxGeometry args={[0.12, 0.42, 0.36]} />
        <meshStandardMaterial color="#0e0e12" roughness={0.9} />
      </mesh>
      {/* Lens barrel */}
      <mesh position={[-0.08, 0, 0.28]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.17, 0.19, 0.26, 32]} />
        <meshStandardMaterial color="#121216" metalness={0.8} roughness={0.2} />
      </mesh>
      {/* Red Leica-style dot */}
      <mesh position={[0.26, 0.14, 0.19]}>
        <circleGeometry args={[0.035, 16]} />
        <meshBasicMaterial color="#92140c" />
      </mesh>

      {isHover && (
        <Html position={[0, 0.55, 0]} center>
          <div className="desk-tag">VISUAL STORYTELLING</div>
        </Html>
      )}
    </group>
  )
}

function Guitar({ position, hovered, setHovered }) {
  const isHover = hovered === 'MUSIC'
  return (
    <group
      position={position}
      rotation={[0.15, -0.4, 0.18]}
      onPointerEnter={(e) => { e.stopPropagation(); sound.playHover(); setHovered('MUSIC') }}
      onPointerLeave={() => setHovered(null)}
    >
      {/* Lower bout */}
      <mesh castShadow receiveShadow position={[0, 0.3, 0]}>
        <cylinderGeometry args={[0.55, 0.55, 0.16, 32]} />
        <meshStandardMaterial color="#2d1c16" roughness={0.4} metalness={0.2} />
      </mesh>
      {/* Upper bout */}
      <mesh castShadow receiveShadow position={[0, 0.95, 0]}>
        <cylinderGeometry args={[0.42, 0.42, 0.14, 32]} />
        <meshStandardMaterial color="#2d1c16" roughness={0.4} metalness={0.2} />
      </mesh>
      {/* Sound hole */}
      <mesh position={[0, 0.8, 0.085]}>
        <cylinderGeometry args={[0.16, 0.16, 0.02, 32]} rotation={[Math.PI / 2, 0, 0]} />
        <meshStandardMaterial color="#120c09" roughness={0.9} />
      </mesh>
      {/* Neck */}
      <mesh position={[0, 1.9, 0]} castShadow>
        <boxGeometry args={[0.11, 1.4, 0.06]} />
        <meshStandardMaterial color="#1e1814" roughness={0.5} />
      </mesh>
      {/* Headstock */}
      <mesh position={[0, 2.75, 0.02]} rotation={[0.15, 0, 0]}>
        <boxGeometry args={[0.14, 0.38, 0.05]} />
        <meshStandardMaterial color="#2d1c16" roughness={0.4} />
      </mesh>

      {isHover && (
        <Html position={[0, 2.9, 0]} center>
          <div className="desk-tag">CREATIVE FLOW</div>
        </Html>
      )}
    </group>
  )
}

function Notebook({ position, hovered, setHovered }) {
  const isHover = hovered === 'IDEAS'
  return (
    <group
      position={position}
      rotation={[0, 0.32, 0]}
      onPointerEnter={(e) => { e.stopPropagation(); sound.playHover(); setHovered('IDEAS') }}
      onPointerLeave={() => setHovered(null)}
    >
      {/* Cover */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.9, 0.05, 1.25]} />
        <meshStandardMaterial color="#1e1e24" roughness={0.7} />
      </mesh>
      {/* Pages edge */}
      <mesh position={[0.02, 0.035, 0]}>
        <boxGeometry args={[0.82, 0.035, 1.18]} />
        <meshStandardMaterial color="#f5ece2" roughness={0.95} />
      </mesh>
      {/* Ribbon bookmark */}
      <mesh position={[0.1, 0.04, 0.6]}>
        <boxGeometry args={[0.05, 0.01, 0.2]} />
        <meshBasicMaterial color="#92140c" />
      </mesh>
      {/* Architectural drafting pen */}
      <mesh position={[0.55, 0.04, 0]} rotation={[0, 0.05, 0]} castShadow>
        <cylinderGeometry args={[0.018, 0.018, 0.95, 16]} />
        <meshStandardMaterial color="#222228" metalness={0.7} roughness={0.3} />
      </mesh>

      {isHover && (
        <Html position={[0, 0.45, 0]} center>
          <div className="desk-tag">IDEAS & RESEARCH</div>
        </Html>
      )}
    </group>
  )
}

function CoffeeCup({ position, hovered, setHovered }) {
  const isHover = hovered === 'FUEL'
  return (
    <group
      position={position}
      onPointerEnter={(e) => { e.stopPropagation(); sound.playHover(); setHovered('FUEL') }}
      onPointerLeave={() => setHovered(null)}
    >
      {/* Ceramic Mug */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.2, 0.16, 0.4, 32]} />
        <meshStandardMaterial color="#f5ece2" roughness={0.3} metalness={0.1} />
      </mesh>
      {/* Espresso */}
      <mesh position={[0, 0.15, 0]}>
        <cylinderGeometry args={[0.17, 0.17, 0.02, 32]} />
        <meshStandardMaterial color="#321b10" roughness={0.7} />
      </mesh>
      {/* Handle */}
      <mesh position={[0.24, 0, 0]}>
        <torusGeometry args={[0.11, 0.028, 12, 24, Math.PI]} />
        <meshStandardMaterial color="#f5ece2" roughness={0.3} />
      </mesh>
      {/* Saucer */}
      <mesh position={[0, -0.22, 0]} receiveShadow>
        <cylinderGeometry args={[0.34, 0.28, 0.03, 32]} />
        <meshStandardMaterial color="#f5ece2" roughness={0.3} />
      </mesh>

      {isHover && (
        <Html position={[0, 0.55, 0]} center>
          <div className="desk-tag">FUEL & FOCUS</div>
        </Html>
      )}
    </group>
  )
}

function Smartphone({ position, hovered, setHovered }) {
  const isHover = hovered === 'CONNECT'
  return (
    <group
      position={position}
      rotation={[0, 0.1, 0]}
      onPointerEnter={(e) => { e.stopPropagation(); sound.playHover(); setHovered('CONNECT') }}
      onPointerLeave={() => setHovered(null)}
    >
      {/* Phone chassis */}
      <mesh castShadow receiveShadow>
        <boxGeometry args={[0.38, 0.03, 0.72]} />
        <meshStandardMaterial color="#1a1a20" metalness={0.9} roughness={0.2} />
      </mesh>
      {/* Screen */}
      <mesh position={[0, 0.02, 0]}>
        <boxGeometry args={[0.34, 0.005, 0.68]} />
        <meshStandardMaterial color="#0f0f14" emissive="#92140c" emissiveIntensity={0.2} />
      </mesh>

      {isHover && (
        <Html position={[0, 0.4, 0]} center>
          <div className="desk-tag">COLLABORATE</div>
        </Html>
      )}
    </group>
  )
}

/* ── Studio Desk Surface ────────────────────────────────────────── */
function DeskSurface() {
  return (
    <group position={[0, -0.85, 0]}>
      {/* Main Tabletop */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <boxGeometry args={[14, 8, 0.08]} />
        <meshStandardMaterial color="#1e1e24" roughness={0.85} metalness={0.15} />
      </mesh>
      {/* Desk Mat */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.05, 0]} receiveShadow>
        <boxGeometry args={[5.5, 2.5, 0.015]} />
        <meshStandardMaterial color="#16161b" roughness={0.9} />
      </mesh>
    </group>
  )
}

/* ── Camera Rig with Parallax ───────────────────────────────────── */
function CameraRig({ mousePosition }) {
  const { camera, size } = useThree()

  useFrame(() => {
    const targetX = (mousePosition.x / size.width - 0.5) * 1.8
    const targetY = -(mousePosition.y / size.height - 0.5) * 1.2

    camera.position.x += (targetX - camera.position.x) * 0.05
    camera.position.y += (targetY + 2.3 - camera.position.y) * 0.05
    camera.lookAt(0, 0.1, -0.4)
  })

  return null
}

/* ── Mouse-Following Spotlight ──────────────────────────────────── */
function CursorFollowLight({ mousePosition }) {
  const lightRef = useRef()
  const { size } = useThree()

  useFrame(() => {
    if (lightRef.current) {
      const x = (mousePosition.x / size.width - 0.5) * 6
      const z = -(mousePosition.y / size.height - 0.5) * 4
      lightRef.current.position.x += (x - lightRef.current.position.x) * 0.08
      lightRef.current.position.z += (z - lightRef.current.position.z) * 0.08
    }
  })

  return (
    <pointLight
      ref={lightRef}
      position={[0, 4, 1]}
      intensity={3.2}
      color="#fff8f0"
      distance={8}
      decay={2}
    />
  )
}

/* ── Full Interactive Scene ─────────────────────────────────────── */
function Scene({ hovered, setHovered }) {
  const mousePosition = useMousePosition()

  return (
    <>
      <CameraRig mousePosition={mousePosition} />
      <CursorFollowLight mousePosition={mousePosition} />

      {/* Ambient Fill */}
      <ambientLight intensity={0.55} color="#fff8f0" />

      {/* Main Studio Key Light */}
      <spotLight
        position={[4, 7, 5]}
        intensity={4.5}
        angle={0.65}
        penumbra={0.8}
        color="#fff8f0"
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-bias={-0.0001}
      />

      {/* Crimson Accent Rim Light */}
      <spotLight
        position={[-5, 4, -3]}
        intensity={3.0}
        angle={0.8}
        penumbra={0.9}
        color="#92140c"
      />

      {/* Soft Top Down Fill */}
      <directionalLight position={[0, 6, 0]} intensity={0.4} color="#f5ece2" />

      {/* Desk and Equipment */}
      <DeskSurface />

      <Monitor position={[-0.2, 0.45, -1.1]} hovered={hovered} setHovered={setHovered} />
      <Keyboard position={[-0.2, -0.75, 0.35]} hovered={hovered} setHovered={setHovered} />
      <Mouse position={[1.4, -0.78, 0.38]} hovered={hovered} setHovered={setHovered} />

      <StudioSpeakers
        leftPos={[-2.4, -0.22, -1.0]}
        rightPos={[2.1, -0.22, -1.0]}
        hovered={hovered}
        setHovered={setHovered}
      />

      <Camera position={[2.6, -0.58, 0.1]} hovered={hovered} setHovered={setHovered} />
      <Notebook position={[1.9, -0.78, 0.8]} hovered={hovered} setHovered={setHovered} />
      <CoffeeCup position={[-1.4, -0.65, 0.4]} hovered={hovered} setHovered={setHovered} />
      <Smartphone position={[-1.7, -0.81, 0.85]} hovered={hovered} setHovered={setHovered} />
      <Guitar position={[-3.3, -0.7, -0.3]} hovered={hovered} setHovered={setHovered} />
    </>
  )
}

export default function HeroScene({ hovered, setHovered }) {
  return (
    <Canvas
      camera={{ position: [0, 2.3, 6.2], fov: 42 }}
      shadows
      dpr={[1, 1.5]}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <Scene hovered={hovered} setHovered={setHovered} />
    </Canvas>
  )
}
