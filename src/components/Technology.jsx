import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { sound } from '../utils/audio'
import styles from './Technology.module.css'

const TECH_DATA = [
  {
    category: 'ENGINEERING',
    items: [
      { name: 'JavaScript / TypeScript', spec: 'Type-safe functional & object-oriented architectures. Strict interfaces, zero runtime exceptions.' },
      { name: 'React & Next.js', spec: 'Component lifecycles, custom hook primitives, concurrent rendering, and performance profiling.' },
      { name: 'Node.js & Express', spec: 'Event-driven asynchronous services, REST & WebSocket microservices, and middleware orchestration.' },
      { name: 'Python', spec: 'Data modeling, machine learning script pipelines, mathematical simulations, and backend microservices.' },
      { name: 'C++ & JUCE', spec: 'Real-time audio DSP thread processing, circular buffers, and native cross-platform audio applications.' },
      { name: 'SQL & Relational DBs', spec: 'Schema normalization, indexed query optimization, ACID compliance in MySQL and PostgreSQL.' },
      { name: 'Modern CSS & Canvas', spec: 'CSS architecture, container queries, hardware-accelerated Canvas 2D rendering pipelines.' },
    ]
  },
  {
    category: 'AI & INTELLIGENT SYSTEMS',
    items: [
      { name: 'OpenAI & Gemini APIs', spec: 'Production multimodal prompting, structured JSON schema outputs, and token budget management.' },
      { name: 'LLM Agentic Workflows', spec: 'Tool calling loops, autonomous evaluation chains, and multi-turn conversational agents.' },
      { name: 'Vector Embeddings', spec: 'Semantic vector search indexing, cosine similarity scoring, and retrieval augmented generation (RAG).' },
      { name: 'Prompt Engineering', spec: 'Few-shot system prompt architectures, guardrails, and deterministic parser validation.' },
    ]
  },
  {
    category: 'CREATIVE TECHNOLOGY',
    items: [
      { name: 'Three.js & WebGL', spec: 'Scene graph architecture, matrix transforms, custom GLSL vertex/fragment shaders, and 60FPS render loops.' },
      { name: 'Framer Motion', spec: 'Spring physics, layout animations, gestures, and orchestrated scroll-linked timelines.' },
      { name: 'GSAP (GreenSock)', spec: 'Precise SVG timeline coordination, complex tween orchestration, and scrubbed scroll triggers.' },
      { name: 'Web Audio API', spec: 'Synthesized sound oscillators, gain envelopes, and audio-reactive web visualizations.' },
    ]
  },
  {
    category: 'DESIGN & DIGITAL MEDIA',
    items: [
      { name: 'Figma', spec: 'Design tokens, auto-layout responsive components, editorial typography systems, and prototyping.' },
      { name: 'Premiere Pro', spec: 'Non-linear video editing, pacing, color grading, and editorial storytelling cuts.' },
      { name: 'After Effects', spec: 'Motion graphics, kinetic typography, kinetic logo identities, and UI micro-animations.' },
      { name: 'Canva & Vector Media', spec: 'Rapid graphic layout, marketing collateral, social presence assets, and brand palettes.' },
    ]
  }
]

export default function Technology() {
  const [activeCategory, setActiveCategory] = useState('ENGINEERING')
  const [selectedTech, setSelectedTech] = useState(TECH_DATA[0].items[0])

  const currentGroup = TECH_DATA.find((g) => g.category === activeCategory) || TECH_DATA[0]

  const handleCategorySelect = (cat) => {
    sound.playClick()
    setActiveCategory(cat)
    const newGroup = TECH_DATA.find((g) => g.category === cat)
    if (newGroup && newGroup.items.length > 0) {
      setSelectedTech(newGroup.items[0])
    }
  }

  const handleTechHover = (item) => {
    sound.playHover()
    setSelectedTech(item)
  }

  return (
    <section className={styles.technology} aria-label="Technology and toolkit">
      <div className="container">
        {/* Header */}
        <div className={styles.header}>
          <span className={styles.sublabel}>TOOLKIT & ARSENAL // 05</span>
          <motion.h2
            className={styles.heading}
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            TECHNICAL TOOLKIT
          </motion.h2>
        </div>

        {/* Category Selector Tabs */}
        <div className={styles.tabBar} role="tablist">
          {TECH_DATA.map((group) => (
            <button
              key={group.category}
              role="tab"
              aria-selected={activeCategory === group.category}
              className={`${styles.tabBtn} ${activeCategory === group.category ? styles.tabActive : ''}`}
              onClick={() => handleCategorySelect(group.category)}
              data-cursor="pointer"
            >
              {group.category}
            </button>
          ))}
        </div>

        {/* Interactive 2-Column Split: List + Inspector */}
        <div className={styles.splitGrid}>
          {/* List column */}
          <ul className={styles.techList} role="list">
            {currentGroup.items.map((item, i) => {
              const isSelected = selectedTech?.name === item.name
              return (
                <li
                  key={item.name}
                  className={`${styles.techRow} ${isSelected ? styles.rowSelected : ''}`}
                  onMouseEnter={() => handleTechHover(item)}
                  onClick={() => { sound.playClick(); setSelectedTech(item) }}
                  data-cursor="pointer"
                >
                  <span className={styles.techIndex}>0{i + 1}</span>
                  <span className={styles.techName}>{item.name}</span>
                  <span className={styles.techArrow}>{isSelected ? '●' : '→'}</span>
                </li>
              )
            })}
          </ul>

          {/* Live Inspector card */}
          <div className={styles.inspectorCard}>
            <div className={styles.inspectorHeader}>
              <span className={styles.inspectorDot} />
              <span className={styles.inspectorBadge}>PRODUCTION CONTEXT // {activeCategory}</span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedTech.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.2 }}
                className={styles.inspectorBody}
              >
                <h3 className={styles.inspectorTitle}>{selectedTech.name}</h3>
                <p className={styles.inspectorSpec}>{selectedTech.spec}</p>
                <div className={styles.inspectorMeta}>
                  <span>STATUS: PRODUCTION TESTED</span>
                  <span>PROFICIENCY: HIGH</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
