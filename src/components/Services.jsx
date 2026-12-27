import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { sound } from '../utils/audio'
import styles from './Services.module.css'

const SERVICES = [
  {
    id: '01',
    title: 'Web Development',
    desc: 'Engineering high-performance, accessible, and responsive digital web systems. From semantic modern HTML/CSS architectures to fluid multi-device layouts built for maximum speed and zero bloat.',
    stack: ['Modern Web APIs', 'TypeScript', 'Responsive Layouts', 'Core Web Vitals'],
    signature: 'LIGHTHOUSE 100 • SEMANTIC • ACCESSIBLE'
  },
  {
    id: '02',
    title: 'Frontend Engineering',
    desc: 'Complex single-page applications, design systems, and responsive component libraries. State machines, client cache synchronization, and custom interaction mechanics crafted in modern React.',
    stack: ['React', 'Next.js', 'State Architectures', 'Component Systems'],
    signature: 'ZERO-JANK 60FPS • REACT • TYPESCRIPT'
  },
  {
    id: '03',
    title: 'Full-Stack Development',
    desc: 'Complete end-to-end software architecture. Robust REST/GraphQL API backends, SQL and relational database schemas, secure authentication, and deployment pipelines.',
    stack: ['Node.js', 'Express', 'Python', 'MySQL / PostgreSQL'],
    signature: 'REST / GRAPHQL • SECURE • LOW-LATENCY'
  },
  {
    id: '04',
    title: 'AI Applications',
    desc: 'Building intelligent workflows, LLM agents, dynamic prompt engineering pipelines, and embeddings-driven applications. Turning generative AI into practical, intuitive user-facing software.',
    stack: ['OpenAI API', 'Gemini', 'LLM Chains', 'Vector Embeddings'],
    signature: 'INTELLIGENT WORKFLOWS • STRUCTURED OUTPUT'
  },
  {
    id: '05',
    title: 'Creative Development',
    desc: 'Custom 3D environments, GLSL shaders, Three.js scenes, interactive physics, and generative Canvas art. Bridging the gap between software engineering discipline and artistic digital experiences.',
    stack: ['Three.js', 'WebGL', 'GLSL Shaders', 'Framer Motion'],
    signature: 'WEBGL2 • SHADER ART • MATHEMATICAL PHYSICS'
  },
  {
    id: '06',
    title: 'UI / Visual Design',
    desc: 'Editorial design direction, typography systems, bespoke iconography, and design tokens. Creating tactile, art-directed interfaces that defy generic corporate templates.',
    stack: ['Figma', 'Editorial Layout', 'Design Systems', 'Typography'],
    signature: 'SWISS EDITORIAL • TACTILE AESTHETICS'
  },
  {
    id: '07',
    title: 'Video / Motion',
    desc: 'Motion design systems, kinetic typography, editing, and audio-reactive visuals for digital launches and case study exhibitions.',
    stack: ['Premiere Pro', 'After Effects', 'Kinetic Motion', 'Audio Design'],
    signature: 'STORYTELLING • MICRO-MOTION • KINETIC'
  },
]

export default function Services() {
  const [activeId, setActiveId] = useState('01')

  const toggle = (id) => {
    sound.playClick()
    setActiveId((prev) => (prev === id ? null : id))
  }

  return (
    <section id="services" className={styles.services} aria-label="Services list">
      <div className="container">
        {/* Section Header */}
        <div className={styles.header}>
          <span className={styles.sublabel}>CAPABILITIES // 03</span>
          <motion.h2
            className={styles.heading}
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            SERVICES & EXPERTISE
          </motion.h2>
        </div>

        {/* Interactive List */}
        <div className={styles.list}>
          {SERVICES.map((service, i) => {
            const isActive = activeId === service.id

            return (
              <motion.div
                key={service.id}
                className={`${styles.item} ${isActive ? styles.active : ''}`}
                initial={{ y: 30, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  delay: i * 0.05,
                  duration: 0.6,
                  ease: [0.25, 0.1, 0.25, 1],
                }}
              >
                <button
                  className={styles.trigger}
                  onClick={() => toggle(service.id)}
                  aria-expanded={isActive}
                  aria-controls={`service-desc-${service.id}`}
                  data-cursor="pointer"
                >
                  <span className={styles.number}>{service.id}</span>
                  <span className={styles.title}>{service.title.toUpperCase()}</span>

                  <span className={styles.triggerRight}>
                    <span className={styles.signatureTag}>{service.signature}</span>
                    <motion.span
                      className={styles.icon}
                      animate={{ rotate: isActive ? 45 : 0 }}
                      transition={{ duration: 0.35, ease: [0.25, 0.1, 0.25, 1] }}
                      aria-hidden="true"
                    >
                      +
                    </motion.span>
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isActive && (
                    <motion.div
                      id={`service-desc-${service.id}`}
                      className={styles.descDrawer}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
                    >
                      <div className={styles.descContent}>
                        <p className={styles.descText}>{service.desc}</p>
                        <div className={styles.stackPills}>
                          <span className={styles.stackLabel}>DELIVERABLES & TOOLKIT:</span>
                          {service.stack.map((item) => (
                            <span key={item} className={styles.stackItem}>{item}</span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
