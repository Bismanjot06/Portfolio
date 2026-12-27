import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import styles from './Cursor.module.css'

const SPRING_CONFIG_DOT = { stiffness: 900, damping: 50, mass: 0.1 }
const SPRING_CONFIG_RING = { stiffness: 380, damping: 32, mass: 0.5 }

export default function Cursor() {
  const [cursorText, setCursorText] = useState('')
  const [cursorVariant, setCursorVariant] = useState('default')
  const [isVisible, setIsVisible] = useState(false)
  const [isOverInput, setIsOverInput] = useState(false)

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  const dotX = useSpring(mouseX, SPRING_CONFIG_DOT)
  const dotY = useSpring(mouseY, SPRING_CONFIG_DOT)

  const ringX = useSpring(mouseX, SPRING_CONFIG_RING)
  const ringY = useSpring(mouseY, SPRING_CONFIG_RING)

  useEffect(() => {
    // Only activate on non-touch devices
    if (window.matchMedia('(pointer: coarse)').matches) return

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      if (!isVisible) setIsVisible(true)

      // Check if hovering an input or textarea
      const inputEl = e.target.closest('input, textarea')
      if (inputEl) {
        setIsOverInput(true)
        setCursorText('')
        setCursorVariant('input')
        return
      } else {
        setIsOverInput(false)
      }

      // Check for custom cursor targets
      const target = e.target.closest('[data-cursor], [data-cursor-text], a, button, [role="button"], [role="tab"]')
      if (target) {
        const text = target.getAttribute('data-cursor-text') || target.getAttribute('data-cursor')
        if (text && text !== 'true' && text !== 'pointer') {
          setCursorText(text)
          setCursorVariant('text')
        } else {
          setCursorText('')
          setCursorVariant('pointer')
        }
      } else {
        setCursorText('')
        setCursorVariant('default')
      }
    }

    const handleMouseLeave = (e) => {
      // Only hide if cursor actually exits the browser window
      if (!e.relatedTarget && (e.clientX <= 0 || e.clientY <= 0 || e.clientX >= window.innerWidth || e.clientY >= window.innerHeight)) {
        setIsVisible(false)
      }
    }

    const handleMouseEnter = () => {
      setIsVisible(true)
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)
    document.addEventListener('mouseenter', handleMouseEnter)

    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      document.removeEventListener('mouseenter', handleMouseEnter)
    }
  }, [mouseX, mouseY, isVisible])

  if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) {
    return null
  }

  const showCursor = isVisible && !isOverInput

  return (
    <div
      className={styles.cursorContainer}
      style={{ opacity: showCursor ? 1 : 0 }}
      aria-hidden="true"
    >
      {/* Outer Spring Follower / Expanding Pill */}
      <motion.div
        className={`${styles.ring} ${styles[cursorVariant]}`}
        style={{
          x: ringX,
          y: ringY,
        }}
      >
        {cursorText && (
          <span className={styles.label}>{cursorText}</span>
        )}
      </motion.div>

      {/* Center Precise Dot */}
      <motion.div
        className={`${styles.dot} ${cursorVariant === 'text' ? styles.dotHidden : ''}`}
        style={{
          x: dotX,
          y: dotY,
        }}
      />
    </div>
  )
}
