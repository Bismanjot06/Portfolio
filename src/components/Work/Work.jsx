import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ProjectRow from './ProjectRow'
import FloatingPreview from './FloatingPreview'
import CaseStudyModal from './CaseStudyModal'
import { sound } from '../../utils/audio'
import styles from './Work.module.css'

export const PROJECTS = [
  {
    id: '01',
    name: 'F1 Telemetry Dashboard',
    desc: 'A modern motorsport telemetry dashboard inspired by Formula 1 race engineering systems and live timing interfaces.',
    tech: ['JavaScript', 'React', 'Canvas API'],
    category: 'ENGINEERING',
    domain: 'Motorsport Telemetry & High-Frequency WebGL/Canvas',
    link: 'https://github.com/Bismanjot06/F1-Telemetry-Dashboard',
    highlights: [
      'Multi-channel real-time Canvas telemetry sparklines rendering at 60 FPS without frame drops',
      'Realistic UDP telemetry packet parsing simulation for throttle, brake, RPM, and tyre thermal sensors',
      'Dynamic sector delta calculation with DRS zone activation logic',
      'High-density dark motorsport cockpit interface inspired by pitwall telemetry systems'
    ]
  },
  {
    id: '02',
    name: 'Resonix',
    desc: 'A lightweight audio groovebox built with C++ and JUCE, featuring drum sequencing, real-time playback, and modern DAW-inspired design.',
    tech: ['C++', 'JUCE', 'Audio DSP'],
    category: 'CREATIVE TECH',
    domain: 'Low-Latency Audio DSP & Native Software Engineering',
    link: 'https://github.com/Bismanjot06/Resonix',
    highlights: [
      'Ultra-low-latency audio thread processing buffer (64 samples / 1.4ms)',
      '16-step polyphonic drum sequencer with dynamic velocity mapping',
      'Custom state variable filter (SVF) with cutoff resonance modulation',
      'Hardware-inspired tactile UI built with custom JUCE LookAndFeel architecture'
    ]
  },
  {
    id: '03',
    name: 'AuraLearn',
    desc: 'A dual-interface adaptive Learning Management System (LMS) designed to solve the problem of one-size-fits-all education.',
    tech: ['JavaScript', 'React', 'Node.js', 'AI'],
    category: 'AI SYSTEMS',
    domain: 'Full-Stack Web & Cognitive Modeling',
    link: 'https://github.com/Bismanjot06/AuraLearn',
    highlights: [
      'Dual synchronized interfaces: tailored for student focus and instructor telemetry',
      'AI-driven adaptive difficulty progression modeling based on learner response times',
      'Modular quiz engine with automated concept knowledge graph tracing',
      'Real-time class attrition risk telemetry and instructor intervention alerts'
    ]
  },
  {
    id: '04',
    name: 'Celestial Almanac',
    desc: 'An astronomy-based web project exploring celestial events, moon phases and astronomical data.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    category: 'CREATIVE TECH',
    domain: 'Data Visualization & Web Astronomy',
    link: 'https://github.com/Bismanjot06/CelestialAlmanac',
    highlights: [
      'Accurate mathematical ephemeris calculations for lunar illumination and phase angles',
      'Interactive night sky constellation mapper with celestial coordinate indexing',
      'Astronomical calendar computing meteor showers, eclipses, and orbital events',
      'Minimalist space cartography design with dark mode contrast optimization'
    ]
  },
]

const CATEGORIES = ['ALL', 'ENGINEERING', 'CREATIVE TECH', 'AI SYSTEMS']

export default function Work() {
  const [activeFilter, setActiveFilter] = useState('ALL')
  const [hoveredProject, setHoveredProject] = useState(null)
  const [selectedCaseStudy, setSelectedCaseStudy] = useState(null)

  const filteredProjects = activeFilter === 'ALL'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeFilter)

  const handleFilterClick = (cat) => {
    sound.playClick()
    setActiveFilter(cat)
  }

  return (
    <section id="work" className={styles.work}>
      <div className="container">
        {/* Section Header */}
        <div className={styles.header}>
          <div>
            <span className={styles.labelSub}>EXHIBITION // 2024 — 2026</span>
            <motion.h2
              className={styles.heading}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            >
              SELECTED WORK
            </motion.h2>
          </div>

          {/* Filter Pills */}
          <div className={styles.filterPills} role="tablist">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                role="tab"
                aria-selected={activeFilter === cat}
                className={`${styles.filterBtn} ${activeFilter === cat ? styles.filterActive : ''}`}
                onClick={() => handleFilterClick(cat)}
                data-cursor="pointer"
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Project List */}
        <div className={styles.list} role="list">
          {filteredProjects.map((project, i) => (
            <ProjectRow
              key={project.id}
              project={project}
              index={i}
              onHover={setHoveredProject}
              onSelect={setSelectedCaseStudy}
            />
          ))}
        </div>

        {/* GitHub Direct Link CTA */}
        <div className={styles.cta}>
          <a
            href="https://github.com/Bismanjot06"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.githubLink}
            onClick={() => sound.playClick()}
            data-cursor-text="GITHUB"
          >
            <span>EXPLORE ENTIRE REPOSITORY ARCHIVE ON GITHUB</span>
            <span className={styles.githubArrow}>↗</span>
          </a>
        </div>
      </div>

      {/* Cursor Following Floating Preview */}
      <AnimatePresence>
        {hoveredProject && <FloatingPreview activeProject={hoveredProject} />}
      </AnimatePresence>

      {/* Case Study Modal */}
      {selectedCaseStudy && (
        <CaseStudyModal
          project={selectedCaseStudy}
          onClose={() => setSelectedCaseStudy(null)}
        />
      )}
    </section>
  )
}
