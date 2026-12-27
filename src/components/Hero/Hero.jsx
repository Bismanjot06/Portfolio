import { useState, Suspense } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import HeroScene from './HeroScene'
import styles from './Hero.module.css'

const ROLES = [
  'SOFTWARE ENGINEER',
  'CREATIVE DEVELOPER',
  'SYSTEMS & AI DESIGNER',
]

const scrollVariants = {
  animate: {
    y: [0, 8, 0],
    transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
  },
}

function RoleRotator() {
  const [roleIndex, setRoleIndex] = useState(0)

  return (
    <div className={styles.roleWrapper}>
      <AnimatePresence mode="wait">
        <motion.span
          key={roleIndex}
          className={styles.role}
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -20, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          onAnimationComplete={() => {
            const timer = setTimeout(() => {
              setRoleIndex((i) => (i + 1) % ROLES.length)
            }, 2400)
            return () => clearTimeout(timer)
          }}
        >
          {ROLES[roleIndex]}
        </motion.span>
      </AnimatePresence>
    </div>
  )
}

function HeroFallback() {
  return (
    <div className={styles.fallbackBg}>
      <div className={styles.fallbackGrid} />
      <div className={styles.fallbackGlow} />
    </div>
  )
}

export default function Hero() {
  const [hovered, setHovered] = useState(null)

  return (
    <section id="home" className={styles.hero} aria-label="Hero workspace">
      {/* 3D WebGL Canvas */}
      <div className={styles.canvas} aria-hidden="true">
        <Suspense fallback={<HeroFallback />}>
          <HeroScene hovered={hovered} setHovered={setHovered} />
        </Suspense>
      </div>

      {/* Atmospheric Vignette & Horizon */}
      <div className={styles.gradientBottom} aria-hidden="true" />
      <div className={styles.gradientTop} aria-hidden="true" />

      {/* Technical Spec Badge — top left */}
      <motion.div
        className={styles.specBadge}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.8 }}
      >
        <span className={styles.specDot} />
        <span>STUDIO DESK // WEBGL2 60FPS</span>
      </motion.div>

      {/* Cursor Interaction Hint — top right */}
      <motion.div
        className={styles.cursorHint}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        aria-hidden="true"
      >
        <span>EXPLORE DESK ENVIRONMENT</span>
        <span className={styles.hintArrow}>→</span>
      </motion.div>

      {/* Primary Identity Display — bottom left */}
      <div className={styles.nameBlock}>
        <motion.div
          className={styles.editorialSub}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.8 }}
        >
          <span>ENGINEERING × CREATIVE TECHNOLOGY</span>
        </motion.div>
        <motion.h1
          className={styles.name}
          initial={{ y: 60, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
        >
          BISMANJOT
          <br />
          SINGH
        </motion.h1>
      </div>

      {/* Role Indicator — bottom right */}
      <motion.div
        className={styles.roleBlock}
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.7, duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <span className={styles.roleLabel}>PRACTICE</span>
        <RoleRotator />
      </motion.div>

      {/* Scroll Indicator — bottom center */}
      <motion.div
        className={styles.scrollIndicator}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        aria-label="Scroll to explore"
      >
        <span className={styles.scrollLabel}>SCROLL TO EXPLORE</span>
        <motion.span
          className={styles.scrollArrow}
          variants={scrollVariants}
          animate="animate"
          aria-hidden="true"
        >
          ↓
        </motion.span>
      </motion.div>

      {/* Live Active Object Floating HUD Tag */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            className={styles.objectLabel}
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            aria-live="polite"
          >
            <span className={styles.objectDot} />
            <span>INTERACTING: {hovered}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
