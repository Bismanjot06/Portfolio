import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { sound } from '../../utils/audio'
import { F1Graphic, ResonixGraphic, AuraLearnGraphic, CelestialGraphic } from './ProjectGraphic'
import styles from './CaseStudyModal.module.css'

export default function CaseStudyModal({ project, onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [onClose])

  if (!project) return null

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
    <AnimatePresence>
      <div className={styles.backdrop} onClick={() => { sound.playClick(); onClose() }}>
        <motion.div
          className={styles.modal}
          onClick={(e) => e.stopPropagation()}
          initial={{ y: 80, opacity: 0, scale: 0.98 }}
          animate={{ y: 0, opacity: 1, scale: 1 }}
          exit={{ y: 80, opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-title"
        >
          {/* Header */}
          <div className={styles.header}>
            <div className={styles.headerLeft}>
              <span className={styles.indexNum}>PROJECT {project.id} // CASE STUDY</span>
              <h2 id="modal-title" className={styles.title}>{project.name}</h2>
            </div>
            <button
              className={styles.closeBtn}
              onClick={() => { sound.playClick(); onClose() }}
              aria-label="Close Case Study"
              data-cursor="pointer"
            >
              ✕
            </button>
          </div>

          {/* Interactive Visual Graphic Banner */}
          <div className={styles.graphicContainer}>
            {renderGraphic(project.id)}
          </div>

          {/* Body Content */}
          <div className={styles.contentGrid}>
            <div className={styles.mainInfo}>
              <h3 className={styles.sectionHeading}>OVERVIEW & OBJECTIVE</h3>
              <p className={styles.desc}>{project.desc}</p>

              <h3 className={styles.sectionHeading}>KEY ENGINEERING HIGHLIGHTS</h3>
              <ul className={styles.highlightsList}>
                {project.highlights?.map((h, i) => (
                  <li key={i} className={styles.highlightItem}>
                    <span className={styles.highlightBullet}>▹</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.metaColumn}>
              <div className={styles.metaBlock}>
                <span className={styles.metaLabel}>PRIMARY TECHNOLOGIES</span>
                <div className={styles.techPills}>
                  {project.tech.map((t) => (
                    <span key={t} className={styles.pill}>{t}</span>
                  ))}
                </div>
              </div>

              <div className={styles.metaBlock}>
                <span className={styles.metaLabel}>ROLE & DOMAIN</span>
                <span className={styles.metaVal}>{project.domain || 'Software Engineering / Interactive Systems'}</span>
              </div>

              <div className={styles.metaBlock}>
                <span className={styles.metaLabel}>SOURCE CODE & DOCUMENTATION</span>
                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.githubAction}
                  onClick={() => sound.playClick()}
                  data-cursor-text="REPO"
                >
                  VIEW GITHUB REPOSITORY →
                </a>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
