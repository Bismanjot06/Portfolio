import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useActiveSection } from '../hooks/useActiveSection'
import { sound } from '../utils/audio'
import styles from './Navbar.module.css'

const NAV_LINKS = [
  { label: 'HOME', href: '#home' },
  { label: 'ABOUT', href: '#about' },
  { label: 'WORK', href: '#work' },
  { label: 'SERVICES', href: '#services' },
  { label: 'VISUALS', href: '#visuals' },
  { label: 'CONTACT', href: '#contact' },
]

const SECTION_IDS = ['home', 'about', 'work', 'services', 'visuals', 'contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [soundActive, setSoundActive] = useState(false)
  const [timeString, setTimeString] = useState('')
  const activeSection = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // Live IST Clock
  useEffect(() => {
    const updateTime = () => {
      const now = new Date()
      const istString = now.toLocaleTimeString('en-US', {
        timeZone: 'Asia/Kolkata',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      })
      setTimeString(`${istString} IST`)
    }
    updateTime()
    const timer = setInterval(updateTime, 1000)
    return () => clearInterval(timer)
  }, [])

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const handleNavClick = (href) => {
    sound.playClick()
    setMenuOpen(false)
    const target = document.querySelector(href)
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleSoundToggle = () => {
    const enabled = sound.toggle()
    setSoundActive(enabled)
  }

  return (
    <>
      <motion.nav
        className={`${styles.navbar} ${scrolled ? styles.scrolled : ''}`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <div className={styles.inner}>
          {/* Logo / Monogram */}
          <div className={styles.brand}>
            <a
              href="#home"
              className={styles.logo}
              onClick={(e) => { e.preventDefault(); handleNavClick('#home') }}
              data-cursor-text="TOP"
            >
              <span className={styles.monogram}>BS</span>
              <span className={styles.fullName}>BISMANJOT SINGH</span>
            </a>
            {timeString && (
              <span className={styles.timeTag}>
                <span className={styles.timePulse} />
                {timeString}
              </span>
            )}
          </div>

          {/* Desktop Links + Audio Control */}
          <div className={styles.actions}>
            <ul className={styles.links} role="list">
              {NAV_LINKS.map(({ label, href }) => {
                const sectionId = href.replace('#', '')
                const isActive = activeSection === sectionId
                return (
                  <li key={label}>
                    <a
                      href={href}
                      className={`${styles.link} ${isActive ? styles.active : ''}`}
                      onClick={(e) => { e.preventDefault(); handleNavClick(href) }}
                      onMouseEnter={() => sound.playHover()}
                      data-cursor="pointer"
                    >
                      {label}
                      {isActive && (
                        <motion.span
                          layoutId="activeNavIndicator"
                          className={styles.activeDot}
                          transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                        />
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>

            {/* Audio Toggle */}
            <button
              className={`${styles.audioBtn} ${soundActive ? styles.audioOn : ''}`}
              onClick={handleSoundToggle}
              title={soundActive ? 'Mute sound' : 'Enable audio feedback'}
              aria-label={soundActive ? 'Sound On' : 'Sound Off'}
              data-cursor="pointer"
            >
              <span className={styles.soundWaves}>
                <span className={`${styles.soundBar} ${soundActive ? styles.barAnim1 : ''}`} />
                <span className={`${styles.soundBar} ${soundActive ? styles.barAnim2 : ''}`} />
                <span className={`${styles.soundBar} ${soundActive ? styles.barAnim3 : ''}`} />
              </span>
              <span className={styles.audioLabel}>
                {soundActive ? 'AUDIO ON' : 'AUDIO OFF'}
              </span>
            </button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className={styles.hamburger}
            onClick={() => { sound.playClick(); setMenuOpen(!menuOpen) }}
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            data-cursor="pointer"
          >
            <motion.span
              className={styles.bar}
              animate={menuOpen ? { rotate: 45, y: 7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.span
              className={styles.bar}
              animate={menuOpen ? { opacity: 0 } : { opacity: 1 }}
              transition={{ duration: 0.2 }}
            />
            <motion.span
              className={styles.bar}
              animate={menuOpen ? { rotate: -45, y: -7 } : { rotate: 0, y: 0 }}
              transition={{ duration: 0.3 }}
            />
          </button>
        </div>
      </motion.nav>

      {/* Mobile Overlay Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className={styles.overlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <nav className={styles.overlayNav}>
              {NAV_LINKS.map(({ label, href }, i) => (
                <motion.a
                  key={label}
                  href={href}
                  className={styles.overlayLink}
                  onClick={(e) => { e.preventDefault(); handleNavClick(href) }}
                  initial={{ y: 30, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: 20, opacity: 0 }}
                  transition={{
                    delay: i * 0.06,
                    duration: 0.4,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                >
                  <span className={styles.overlayNum}>0{i + 1}</span>
                  {label}
                </motion.a>
              ))}

              <motion.button
                className={styles.overlayAudio}
                onClick={handleSoundToggle}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.45 }}
              >
                {soundActive ? 'SOUND: ON' : 'SOUND: OFF'}
              </motion.button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
