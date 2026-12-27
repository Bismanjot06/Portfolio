import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { sound } from '../utils/audio'
import styles from './Visuals.module.css'

const VISUAL_PIECES = [
  {
    id: 'vis-1',
    title: 'KINETIC MONOLITH // 01',
    category: 'SWISS TYPOGRAPHY & GENERATIVE SYSTEMS',
    size: 'featured',
    year: '2026',
    medium: 'Archival Pigment on Hahnemühle • 700 × 1000 mm',
    desc: 'An exploration of rigid grid structures contrasted with organic mathematical curves. Designed at the intersection of early Swiss International Style and algorithmic geometry.',
    art: (
      <svg width="100%" height="100%" viewBox="0 0 700 900" preserveAspectRatio="none">
        <rect width="700" height="900" fill="#121216" />
        {/* Editorial Swiss grid lines */}
        {Array.from({ length: 18 }).map((_, i) => (
          <line key={i} x1="40" y1={50 + i * 46} x2="660" y2={50 + i * 46} stroke="rgba(255,248,240,0.05)" strokeWidth="1" />
        ))}
        {/* Large red circle */}
        <circle cx="450" cy="380" r="180" fill="#92140c" />
        <circle cx="450" cy="380" r="179" fill="none" stroke="#fff8f0" strokeWidth="1" />
        {/* Diagonal architectural axis */}
        <line x1="40" y1="840" x2="660" y2="60" stroke="#fff8f0" strokeWidth="2.5" />
        {/* Brutalist typography */}
        <text x="50" y="160" fill="#fff8f0" fontFamily="sans-serif" fontSize="64" fontWeight="900" letterSpacing="4">STRUCTURE</text>
        <text x="50" y="230" fill="#92140c" fontFamily="sans-serif" fontSize="64" fontWeight="900" letterSpacing="4">& ORDER</text>
        <text x="50" y="270" fill="rgba(255,248,240,0.5)" fontFamily="monospace" fontSize="14" letterSpacing="2">BISMANJOT SINGH // ATELIER 2026</text>
        {/* Geometric cutout bars */}
        <rect x="50" y="320" width="160" height="12" fill="#fff8f0" />
        <rect x="50" y="340" width="100" height="12" fill="#fff8f0" />
        <rect x="50" y="360" width="220" height="12" fill="#92140c" />
        <text x="50" y="820" fill="rgba(255,248,240,0.6)" fontFamily="monospace" fontSize="11" letterSpacing="3">01 / FORM FOLLOWS COMPUTATION</text>
      </svg>
    )
  },
  {
    id: 'vis-2',
    title: 'TELEMETRY HUD // MONZA',
    category: 'MOTORSPORT UI EXPERIMENT',
    size: 'small',
    year: '2026',
    medium: 'Digital Vector Interface Print • 400 × 500 mm',
    desc: 'High-density telemetry HUD screen designed for ultra-fast ocular data parsing at 340 km/h.',
    art: (
      <svg width="100%" height="100%" viewBox="0 0 400 500" preserveAspectRatio="none">
        <rect width="400" height="500" fill="#0d0d11" />
        <circle cx="200" cy="220" r="120" fill="none" stroke="rgba(255,248,240,0.15)" strokeWidth="1" strokeDasharray="4 4" />
        <circle cx="200" cy="220" r="80" fill="none" stroke="#92140c" strokeWidth="2" />
        <path d="M 120 220 L 280 220 M 200 140 L 200 300" stroke="rgba(255,248,240,0.2)" strokeWidth="1" />
        <circle cx="230" cy="190" r="8" fill="#92140c" />
        <text x="30" y="60" fill="#fff8f0" fontFamily="monospace" fontSize="16" fontWeight="bold">TELEMETRY_HUD</text>
        <text x="30" y="80" fill="#92140c" fontFamily="monospace" fontSize="11">LATERAL G-FORCE: 5.2G</text>
        <text x="30" y="440" fill="rgba(255,248,240,0.5)" fontFamily="monospace" fontSize="10">SECTOR DELTA: -0.064s</text>
      </svg>
    )
  },
  {
    id: 'vis-3',
    title: 'FOURIER SPECTRAL ANALYSIS',
    category: 'AUDIO DSP VISUALIZATION',
    size: 'medium',
    year: '2025',
    medium: 'Acoustic Soundwave Graph Print • 600 × 420 mm',
    desc: 'Mathematical transformation of audio signals from time-domain to frequency-domain rendered as architectural contours.',
    art: (
      <svg width="100%" height="100%" viewBox="0 0 600 420" preserveAspectRatio="none">
        <rect width="600" height="420" fill="#141419" />
        {/* Frequency bars */}
        {Array.from({ length: 32 }).map((_, i) => {
          const h = 40 + Math.sin(i * 0.3) * 110 + Math.cos(i * 0.7) * 40
          return (
            <rect
              key={i}
              x={40 + i * 16}
              y={340 - h}
              width="10"
              height={h}
              fill={i > 12 && i < 22 ? '#92140c' : '#f5ece2'}
              opacity={0.85}
            />
          )
        })}
        <line x1="40" y1="340" x2="560" y2="340" stroke="#fff8f0" strokeWidth="1.5" />
        <text x="40" y="60" fill="#fff8f0" fontFamily="sans-serif" fontSize="24" fontWeight="bold" letterSpacing="2">FAST FOURIER TRANSFORM</text>
        <text x="40" y="84" fill="#92140c" fontFamily="monospace" fontSize="11">SAMPLING: 96,000 HZ // 32-BIT FLOAT</text>
      </svg>
    )
  },
  {
    id: 'vis-4',
    title: 'CELESTIAL CARTOGRAPHY',
    category: 'ASTRONOMY & EPHEMERIS',
    size: 'small',
    year: '2025',
    medium: 'Astrolabe Print • 400 × 480 mm',
    desc: 'Equatorial coordinate grid mapping stellar positions, vernal equinox precession, and lunar nodes.',
    art: (
      <svg width="100%" height="100%" viewBox="0 0 400 480" preserveAspectRatio="none">
        <rect width="400" height="480" fill="#0f0f13" />
        <circle cx="200" cy="240" r="140" fill="none" stroke="rgba(255,248,240,0.2)" strokeWidth="1" />
        <circle cx="200" cy="240" r="95" fill="none" stroke="#92140c" strokeWidth="1.5" />
        <circle cx="200" cy="240" r="45" fill="none" stroke="rgba(255,248,240,0.3)" strokeWidth="1" strokeDasharray="3 3" />
        {/* Star dots */}
        <circle cx="140" cy="180" r="3" fill="#fff8f0" />
        <circle cx="250" cy="210" r="4" fill="#92140c" />
        <circle cx="180" cy="290" r="2.5" fill="#fff8f0" />
        <text x="30" y="50" fill="#fff8f0" fontFamily="monospace" fontSize="14" fontWeight="bold">ORBITAL EPHEMERIS</text>
        <text x="30" y="70" fill="rgba(255,248,240,0.4)" fontFamily="monospace" fontSize="10">COORDINATE EPOCH J2000</text>
      </svg>
    )
  },
  {
    id: 'vis-5',
    title: 'LATENT TOPOLOGY // NEURAL',
    category: 'GENERATIVE AI MANIFOLD',
    size: 'small',
    year: '2026',
    medium: 'Algorithmic Plotter Output • 380 × 460 mm',
    desc: 'High-dimensional latent space representation projected onto a 2D isometric manifold.',
    art: (
      <svg width="100%" height="100%" viewBox="0 0 380 460" preserveAspectRatio="none">
        <rect width="380" height="460" fill="#151318" />
        {/* Isometric network mesh */}
        {Array.from({ length: 8 }).map((_, r) =>
          Array.from({ length: 6 }).map((_, c) => (
            <circle
              key={`${r}-${c}`}
              cx={60 + c * 50}
              cy={120 + r * 35}
              r={(r + c) % 3 === 0 ? 5 : 2.5}
              fill={(r + c) % 3 === 0 ? '#92140c' : '#fff8f0'}
            />
          ))
        )}
        <path d="M 60 120 L 160 155 L 210 225 L 310 330" fill="none" stroke="#92140c" strokeWidth="2" />
        <text x="30" y="50" fill="#fff8f0" fontFamily="monospace" fontSize="13" fontWeight="bold">LATENT_MANIFOLD</text>
        <text x="30" y="70" fill="#92140c" fontFamily="monospace" fontSize="10">DIMENSIONS: 1536 EMBEDDINGS</text>
      </svg>
    )
  }
]

export default function Visuals() {
  const [selectedPiece, setSelectedPiece] = useState(null)

  const handlePieceClick = (piece) => {
    sound.playClick()
    setSelectedPiece(piece)
  }

  return (
    <section id="visuals" className={styles.visuals} aria-label="Visual art gallery">
      <div className="container">
        {/* Editorial Section Header */}
        <div className={styles.header}>
          <span className={styles.sublabel}>EXHIBITION ARCHIVE // 04</span>
          <motion.h2
            className={styles.heading}
            initial={{ y: 40, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
          >
            VISUAL WORK & GRAPHICS
          </motion.h2>
          <p className={styles.subheading}>
            POSTERS • UI EXPERIMENTS • GENERATIVE SYSTEMS • EDITORIAL CARTOGRAPHY
          </p>
        </div>

        {/* Asymmetric Exhibition Gallery */}
        <div className={styles.grid}>
          {VISUAL_PIECES.map((item, i) => (
            <motion.div
              key={item.id}
              className={`${styles.item} ${styles[item.size]}`}
              onClick={() => handlePieceClick(item)}
              initial={{ y: 40, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.08, duration: 0.7, ease: [0.25, 0.1, 0.25, 1] }}
              data-cursor-text="INSPECT"
            >
              <div className={styles.artFrame}>
                {item.art}
                <div className={styles.overlay}>
                  <span className={styles.overlayBtn}>VIEW ARTWORK ↗</span>
                </div>
              </div>

              <div className={styles.caption}>
                <div className={styles.captionHeader}>
                  <span className={styles.captionCat}>{item.category}</span>
                  <span className={styles.captionYear}>{item.year}</span>
                </div>
                <h3 className={styles.captionTitle}>{item.title}</h3>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Inspection Modal */}
      <AnimatePresence>
        {selectedPiece && (
          <div
            className={styles.modalBackdrop}
            onClick={() => { sound.playClick(); setSelectedPiece(null) }}
          >
            <motion.div
              className={styles.modalCard}
              onClick={(e) => e.stopPropagation()}
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3 }}
            >
              <div className={styles.modalHeader}>
                <div>
                  <span className={styles.modalCategory}>{selectedPiece.category}</span>
                  <h3 className={styles.modalTitle}>{selectedPiece.title}</h3>
                </div>
                <button
                  className={styles.modalClose}
                  onClick={() => { sound.playClick(); setSelectedPiece(null) }}
                  data-cursor="pointer"
                >
                  ✕
                </button>
              </div>

              <div className={styles.modalArtContainer}>
                {selectedPiece.art}
              </div>

              <div className={styles.modalFooter}>
                <div className={styles.modalMeta}>
                  <span className={styles.metaLabel}>SPECIFICATIONS:</span>
                  <span className={styles.metaValue}>{selectedPiece.medium}</span>
                </div>
                <p className={styles.modalDesc}>{selectedPiece.desc}</p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}
