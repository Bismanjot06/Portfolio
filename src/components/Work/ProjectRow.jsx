import { motion } from 'framer-motion'
import { sound } from '../../utils/audio'
import styles from './ProjectRow.module.css'

export default function ProjectRow({ project, index, onHover, onSelect }) {
  return (
    <motion.div
      className={styles.row}
      onMouseEnter={() => { sound.playHover(); onHover(project) }}
      onMouseLeave={() => onHover(null)}
      onClick={() => { sound.playClick(); onSelect(project) }}
      aria-label={`View ${project.name} case study`}
      initial={{ y: 40, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        delay: index * 0.08,
        duration: 0.7,
        ease: [0.25, 0.1, 0.25, 1],
      }}
      data-cursor-text="CASE"
    >
      {/* Number */}
      <span className={styles.number}>{project.id}</span>

      {/* Main Content */}
      <div className={styles.content}>
        <div className={styles.categoryTag}>{project.category}</div>
        <h3 className={styles.name}>{project.name}</h3>
        <p className={styles.desc}>{project.desc}</p>
      </div>

      {/* Tech Pills + Action Button */}
      <div className={styles.meta}>
        <div className={styles.tech}>
          {project.tech.map((t) => (
            <span key={t} className={styles.pill}>{t}</span>
          ))}
        </div>
        <div className={styles.actionWrapper}>
          <span className={styles.arrow}>EXPLORE CASE STUDY ↗</span>
        </div>
      </div>
    </motion.div>
  )
}
