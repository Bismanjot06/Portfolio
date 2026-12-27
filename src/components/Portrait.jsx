import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence, useSpring, useMotionValue } from 'framer-motion'
import { sound } from '../utils/audio'
import styles from './Portrait.module.css'

// Curated artistic portrait frames for Bismanjot Singh
const PORTRAITS = [
  {
    id: 'frame-1',
    title: 'THE ARCHITECT',
    sub: 'Software Engineering & Scalable Systems',
    spec: 'ISO 400 • F/1.8 • 1/250s',
    bg: '#141419',
    accentColor: '#92140c',
    art: (
      <svg width="100%" height="100%" viewBox="0 0 400 560" preserveAspectRatio="none">
        <defs>
          <linearGradient id="grad1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#22222a" />
            <stop offset="100%" stopColor="#0c0c10" />
          </linearGradient>
        </defs>
        <rect width="400" height="560" fill="url(#grad1)" />
        {/* Subtle grid lines */}
        {Array.from({ length: 14 }).map((_, i) => (
          <line key={i} x1="0" y1={i * 40} x2="400" y2={i * 40} stroke="rgba(255,248,240,0.03)" strokeWidth="1" />
        ))}
        {Array.from({ length: 10 }).map((_, i) => (
          <line key={i} x1={i * 40} y1="0" x2={i * 40} y2="560" stroke="rgba(255,248,240,0.03)" strokeWidth="1" />
        ))}
        {/* Stylized geometric silhouette & code vectors */}
        <circle cx="200" cy="200" r="100" fill="none" stroke="#92140c" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="200" cy="200" r="70" fill="rgba(146, 20, 12, 0.15)" />
        {/* Human portrait silhouette representation */}
        <path d="M 150 200 C 150 140, 250 140, 250 200 C 250 240, 230 260, 200 265 C 170 260, 150 240, 150 200 Z" fill="#fff8f0" opacity="0.9" />
        <path d="M 110 360 C 110 280, 290 280, 290 360 L 290 560 L 110 560 Z" fill="#fff8f0" opacity="0.85" />
        {/* Overlaid code matrix */}
        <text x="30" y="440" fill="#92140c" fontFamily="monospace" fontSize="12" letterSpacing="2">class Engineer {"{"}</text>
        <text x="50" y="465" fill="rgba(255,248,240,0.6)" fontFamily="monospace" fontSize="11">name: "Bismanjot Singh";</text>
        <text x="50" y="485" fill="rgba(255,248,240,0.6)" fontFamily="monospace" fontSize="11">stack: ["Three.js", "C++", "React"];</text>
        <text x="30" y="510" fill="#92140c" fontFamily="monospace" fontSize="12">{"}"}</text>
      </svg>
    )
  },
  {
    id: 'frame-2',
    title: 'THE CREATIVE DEVELOPER',
    sub: 'Real-Time Graphics & WebGL Shaders',
    spec: 'LEICA M11 • SUMMILUX 35MM',
    bg: '#181212',
    accentColor: '#d48a37',
    art: (
      <svg width="100%" height="100%" viewBox="0 0 400 560" preserveAspectRatio="none">
        <rect width="400" height="560" fill="#140f10" />
        {/* Generative wave curves */}
        {Array.from({ length: 18 }).map((_, i) => (
          <path
            key={i}
            d={`M 0 ${160 + i * 16} Q 100 ${100 + i * 14}, 200 ${200 + i * 12} T 400 ${180 + i * 14}`}
            fill="none"
            stroke={i % 3 === 0 ? '#92140c' : 'rgba(255,248,240,0.08)'}
            strokeWidth={i % 3 === 0 ? '1.5' : '1'}
          />
        ))}
        {/* Head profile vector */}
        <circle cx="200" cy="190" r="60" fill="#f5ece2" />
        <path d="M 120 340 C 130 260, 270 260, 280 340 L 280 560 L 120 560 Z" fill="#f5ece2" opacity="0.9" />
        <circle cx="200" cy="190" r="110" fill="none" stroke="rgba(212,138,55,0.4)" strokeWidth="1" />
        <text x="30" y="520" fill="#d48a37" fontFamily="monospace" fontSize="11" letterSpacing="3">INTERACTIVE EXHIBITION // 2026</text>
      </svg>
    )
  },
  {
    id: 'frame-3',
    title: 'THE DESIGNER',
    sub: 'Editorial Direction & Typography',
    spec: 'SWISS RASTER GRID • BEBAS NEUE',
    bg: '#0f1418',
    accentColor: '#2bb673',
    art: (
      <svg width="100%" height="100%" viewBox="0 0 400 560" preserveAspectRatio="none">
        <rect width="400" height="560" fill="#0d1114" />
        {/* Bauhaus diagonal geometry */}
        <line x1="0" y1="0" x2="400" y2="560" stroke="rgba(255,248,240,0.05)" strokeWidth="1" />
        <line x1="400" y1="0" x2="0" y2="560" stroke="rgba(255,248,240,0.05)" strokeWidth="1" />
        <rect x="140" y="130" width="120" height="150" fill="none" stroke="#fff8f0" strokeWidth="2" />
        <circle cx="200" cy="205" r="50" fill="#92140c" opacity="0.85" />
        <path d="M 130 360 L 270 360 L 270 560 L 130 560 Z" fill="#fff8f0" opacity="0.85" />
        <text x="30" y="80" fill="#fff8f0" fontFamily="sans-serif" fontSize="38" fontWeight="bold" letterSpacing="4">FORM</text>
        <text x="30" y="115" fill="#92140c" fontFamily="sans-serif" fontSize="38" fontWeight="bold" letterSpacing="4">FUNCTION</text>
      </svg>
    )
  }
]

const INTERVAL = 3600

export default function Portrait() {
  const [index, setIndex] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const intervalRef = useRef(null)
  const containerRef = useRef(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const springX = useSpring(mouseX, { stiffness: 140, damping: 20 })
  const springY = useSpring(mouseY, { stiffness: 140, damping: 20 })

  const startRotation = useCallback(() => {
    intervalRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % PORTRAITS.length)
    }, INTERVAL)
  }, [])

  const stopRotation = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current)
  }, [])

  useEffect(() => {
    startRotation()
    return stopRotation
  }, [startRotation, stopRotation])

  const handleMouseEnter = () => {
    setIsHovered(true)
    stopRotation()
    sound.playHover()
  }

  const handleMouseLeave = () => {
    setIsHovered(false)
    mouseX.set(0)
    mouseY.set(0)
    startRotation()
  }

  const handleMouseMove = (e) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const cx = rect.left + rect.width / 2
    const cy = rect.top + rect.height / 2
    const dx = (e.clientX - cx) / rect.width
    const dy = (e.clientY - cy) / rect.height
    mouseX.set(dx * 22)
    mouseY.set(dy * 22)
  }

  const handleManualSelect = (idx) => {
    sound.playClick()
    setIndex(idx)
  }

  const active = PORTRAITS[index]

  return (
    <section className={styles.portrait} aria-label="Portrait gallery">
      <div className="container">
        {/* Editorial Subheader */}
        <div className={styles.header}>
          <span className={styles.sectionLabel}>IDENTITY & PRACTICE // 02</span>
          <motion.h2
            className={styles.title}
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            BISMANJOT SINGH
          </motion.h2>
        </div>

        {/* Interactive Portrait Card Container */}
        <motion.div
          className={styles.imageCardContainer}
          ref={containerRef}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          onMouseMove={handleMouseMove}
          style={{ x: springX, y: springY }}
          data-cursor-text="EXPLORE"
        >
          {/* Card Border / Film Negative Frame */}
          <div className={styles.filmHeader}>
            <span>KODAK TRI-X 400</span>
            <span>35MM FILM // FRAME 0{index + 1}</span>
            <span>{active.spec}</span>
          </div>

          <div className={styles.canvasFrame}>
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                className={styles.artWrapper}
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
              >
                {active.art}
              </motion.div>
            </AnimatePresence>

            {/* Hover Magnetic Label Pill */}
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  className={styles.hoverPill}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.25 }}
                >
                  <span>{active.title}</span>
                  <span className={styles.hoverDot} />
                  <span>VIEW WORK</span>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Film Frame Footer */}
          <div className={styles.filmFooter}>
            <div className={styles.metaLeft}>
              <span className={styles.portraitTitle}>{active.title}</span>
              <span className={styles.portraitSub}>{active.sub}</span>
            </div>

            {/* Switcher Dots */}
            <div className={styles.dots} role="tablist">
              {PORTRAITS.map((p, i) => (
                <button
                  key={p.id}
                  className={`${styles.dot} ${i === index ? styles.dotActive : ''}`}
                  onClick={() => handleManualSelect(i)}
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Frame ${i + 1}`}
                  data-cursor="pointer"
                />
              ))}
            </div>
          </div>
        </motion.div>

        {/* Descriptor quote */}
        <motion.p
          className={styles.descriptor}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.8 }}
        >
          SOFTWARE ENGINEER • CREATIVE DEVELOPER • DESIGNER
        </motion.p>
      </div>
    </section>
  )
}
