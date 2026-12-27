import { motion } from 'framer-motion'
import { sound } from '../utils/audio'
import styles from './Footer.module.css'

const NAV_LINKS = [
  { label: 'ABOUT', href: '#about' },
  { label: 'WORK', href: '#work' },
  { label: 'SERVICES', href: '#services' },
  { label: 'VISUALS', href: '#visuals' },
  { label: 'CONTACT', href: '#contact' },
]

export default function Footer() {
  const scrollToTop = (e) => {
    e.preventDefault()
    sound.playClick()
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className={styles.footer} aria-label="Colophon and footer">
      <div className="container">
        <div className={styles.inner}>

          {/* Top section */}
          <div className={styles.top}>
            <div className={styles.brand}>
              <div className={styles.badgeLine}>
                <span className={styles.brandDot} />
                <span className={styles.brandMeta}>DIGITAL EXHIBITION // COLOPHON 2026</span>
              </div>
              <h2 className={styles.name}>BISMANJOT SINGH</h2>
              <p className={styles.role}>SOFTWARE ENGINEER • CREATIVE DEVELOPER • DESIGNER</p>
            </div>

            <nav className={styles.nav} aria-label="Footer Navigation">
              <span className={styles.navTitle}>DIRECTORY</span>
              {NAV_LINKS.map(({ label, href }) => (
                <a
                  key={label}
                  href={href}
                  className={styles.link}
                  onClick={() => sound.playClick()}
                  data-cursor="pointer"
                >
                  {label}
                </a>
              ))}
              <a
                href="https://github.com/Bismanjot06"
                target="_blank"
                rel="noopener noreferrer"
                className={styles.link}
                onClick={() => sound.playClick()}
                data-cursor="pointer"
              >
                GITHUB REPOSITORIES ↗
              </a>
              <a
                href="mailto:bismanjotsingh755@gmail.com"
                className={styles.link}
                onClick={() => sound.playClick()}
                data-cursor="pointer"
              >
                DIRECT EMAIL ↗
              </a>
            </nav>
          </div>

          {/* Bottom section */}
          <div className={styles.bottom}>
            <div className={styles.copyrightBlock}>
              <p className={styles.copyright}>© 2026 BISMANJOT SINGH. ALL RIGHTS RESERVED.</p>
              <p className={styles.techCredit}>CRAFTED WITH REACT • THREE.JS • GLSL • FRAMER MOTION</p>
            </div>

            <motion.a
              href="#home"
              onClick={scrollToTop}
              className={styles.backToTop}
              whileHover={{ y: -4 }}
              transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              data-cursor-text="TOP"
            >
              <span>BACK TO TOP</span>
              <span className={styles.topArrow}>↑</span>
            </motion.a>
          </div>

        </div>
      </div>
    </footer>
  )
}
