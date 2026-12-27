import { motion, useSpring, useMotionValue } from 'framer-motion'
import { useEffect } from 'react'
import { F1Graphic, ResonixGraphic, AuraLearnGraphic, CelestialGraphic } from './ProjectGraphic'
import styles from './FloatingPreview.module.css'

export default function FloatingPreview({ activeProject }) {
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)

  const springConfig = { stiffness: 220, damping: 25, mass: 0.6 }
  const x = useSpring(mouseX, springConfig)
  const y = useSpring(mouseY, springConfig)

  useEffect(() => {
    const handleMouseMove = (e) => {
      // Offset preview slightly to the right and bottom of cursor
      mouseX.set(e.clientX + 24)
      mouseY.set(e.clientY - 120)
    }

    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [mouseX, mouseY])

  if (!activeProject) return null

  const renderGraphic = (id) => {
    switch (id) {
      case '01': return <F1Graphic />
      case '02': return <ResonixGraphic />
      case '03': return <AuraLearnGraphic />
      case '04': return <CelestialGraphic />
      default: return null
    }
  }

  return (
    <motion.div
      className={styles.floatingCard}
      style={{ x, y }}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.85 }}
      transition={{ duration: 0.25 }}
    >
      <div className={styles.inner}>
        {renderGraphic(activeProject.id)}
      </div>
    </motion.div>
  )
}
