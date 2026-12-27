import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import styles from './About.module.css'

const METADATA = [
  { label: 'NAME', value: 'Bismanjot Singh' },
  { label: 'ROLE', value: 'Software Engineer / Creative Developer' },
  { label: 'FOCUS', value: 'Web · AI · Interactive Experiences · Design' },
  { label: 'EMAIL', value: 'bismanjotsingh755@gmail.com', href: 'mailto:bismanjotsingh755@gmail.com' },
  { label: 'GITHUB', value: 'github.com/Bismanjot06', href: 'https://github.com/Bismanjot06' },
]

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
}

const itemVariants = {
  hidden: { y: 40, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.8, ease: [0.25, 0.1, 0.25, 1] },
  },
}

export default function About() {
  const sectionRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const bgNumberY = useTransform(scrollYProgress, [0, 1], ['10%', '-10%'])

  return (
    <section id="about" className={styles.about} ref={sectionRef}>
      <div className="container">
        <div className={styles.inner}>
          {/* Background large number */}
          <motion.span
            className={styles.bgNumber}
            style={{ y: bgNumberY }}
            aria-hidden="true"
          >
            01
          </motion.span>

          {/* Left column */}
          <motion.div
            className={styles.left}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-80px' }}
          >
            <motion.h2 className={styles.heading} variants={itemVariants}>
              ABOUT
            </motion.h2>
            <motion.p className={styles.statement} variants={itemVariants}>
              I build digital experiences where engineering meets creativity.
            </motion.p>
            <motion.p className={styles.body} variants={itemVariants}>
              I'm Bismanjot Singh — a software engineer and creative developer
              who works across the full stack, from React interfaces and Node.js
              backends to Three.js environments and AI-powered applications.
            </motion.p>
            <motion.p className={styles.body} variants={itemVariants}>
              I don't separate engineering from design. Every project I build
              is shaped by visual judgment, performance discipline, and a
              genuine interest in how interactive technology makes people feel.
              I ship real products — not just experiments.
            </motion.p>
            <motion.p className={styles.body} variants={itemVariants}>
              Currently exploring the intersection of AI, motion, and
              interactive web experiences.
            </motion.p>
          </motion.div>

          {/* Right column — metadata */}
          <motion.div
            className={styles.right}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
          >
            {METADATA.map(({ label, value, href }) => (
              <div key={label} className={styles.metaRow}>
                <span className={styles.metaLabel}>{label}</span>
                {href ? (
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={styles.metaValue + ' ' + styles.metaLink}
                  >
                    {value}
                  </a>
                ) : (
                  <span className={styles.metaValue}>{value}</span>
                )}
              </div>
            ))}

            {/* Status indicator */}
            <div className={styles.status}>
              <span className={styles.statusDot} aria-hidden="true" />
              <span className={styles.statusText}>Available for projects</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
