import styles from './Marquee.module.css'

const ITEMS = [
  'CODE', 'DESIGN', 'AI', 'MOTION', 'EXPERIENCE',
  'ENGINEERING', 'CREATIVITY', 'INTERACTION', 'SYSTEMS',
]

export default function Marquee() {
  // Duplicate items for seamless loop
  const doubled = [...ITEMS, ...ITEMS]

  return (
    <div className={styles.wrapper} aria-hidden="true">
      <div className={styles.track}>
        {doubled.map((item, i) => (
          <span key={i} className={styles.item}>
            {item}
            <span className={styles.separator}>×</span>
          </span>
        ))}
      </div>
    </div>
  )
}
