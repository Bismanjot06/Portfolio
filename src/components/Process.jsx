import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import styles from './Process.module.css'

const STEPS = [
  {
    id: '01',
    title: 'DISCOVER',
    desc: 'Uncovering the fundamental engineering constraints and human requirements. What system are we building? Who interacts with it? What does technical excellence look like?',
    deliverable: 'SYSTEM REQUIREMENTS & FEASIBILITY ANALYSIS'
  },
  {
    id: '02',
    title: 'EXPLORE',
    desc: 'Rapid interactive spikes and architectural exploration. Benchmarking algorithms, experimenting with WebGL/shader physics, and establishing the creative design direction.',
    deliverable: 'WORKING PROTOTYPES & CREATIVE DIRECTION'
  },
  {
    id: '03',
    title: 'BUILD',
    desc: 'Translating concepts into bulletproof, scalable software systems. Writing modular TypeScript/React and native C++ architectures with strict performance discipline.',
    deliverable: 'PRODUCTION CODEBASE & API ARCHITECTURE'
  },
  {
    id: '04',
    title: 'REFINE',
    desc: 'Obsessing over micro-interactions, layout physics, latency, and typography. The difference between average software and unforgettable experiences happens in the details.',
    deliverable: '60FPS PERFORMANCE & ACCESSIBILITY AUDIT'
  },
  {
    id: '05',
    title: 'SHIP',
    desc: 'Deploying with confidence. Monitoring telemetry, gathering real user feedback, and systematically iterating toward longevity.',
    deliverable: 'DEPLOYED SYSTEM & EVOLUTION PLAN'
  },
]

function ProcessStep({ step }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 0.85', 'start 0.35'],
  })
  const opacity = useTransform(scrollYProgress, [0, 1], [0.2, 1])
  const x = useTransform(scrollYProgress, [0, 1], [-25, 0])

  return (
    <motion.div
      ref={ref}
      className={styles.step}
      style={{ opacity, x }}
    >
      <span className={styles.number} aria-hidden="true">
        {step.id}
      </span>
      <div className={styles.content}>
        <div className={styles.deliverableTag}>{step.deliverable}</div>
        <h3 className={styles.title}>{step.title}</h3>
        <p className={styles.desc}>{step.desc}</p>
      </div>
    </motion.div>
  )
}

export default function Process() {
  return (
    <section className={styles.process} aria-label="Process and approach">
      <div className="container">
        <div className={styles.header}>
          <span className={styles.sublabel}>METHODOLOGY // 06</span>
          <motion.h2
            className={styles.heading}
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            HOW I WORK
          </motion.h2>
        </div>

        <div className={styles.list}>
          {STEPS.map((step) => (
            <ProcessStep key={step.id} step={step} />
          ))}
        </div>
      </div>
    </section>
  )
}
