import React from 'react'

export function F1Graphic() {
  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: '#121216',
      borderRadius: '8px',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      border: '1px solid rgba(146, 20, 12, 0.35)',
      fontFamily: 'monospace',
      color: '#fff8f0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Top telemetry HUD */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' }}>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ background: '#92140c', color: '#fff', fontSize: '9px', fontWeight: 'bold', padding: '2px 6px', borderRadius: '2px' }}>F1 TELEMETRY</span>
          <span style={{ fontSize: '10px', color: '#888' }}>SPA-FRANCORCHAMPS // SECTOR 2</span>
        </div>
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#2bb673', display: 'inline-block' }} />
          <span style={{ fontSize: '10px', color: '#2bb673' }}>DRS ACTIVE</span>
        </div>
      </div>

      {/* Speed & Gear Gauge */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', margin: '14px 0' }}>
        <div>
          <div style={{ fontSize: '9px', color: '#888', letterSpacing: '0.1em' }}>VELOCITY</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#fff8f0', lineHeight: 1 }}>
            318 <span style={{ fontSize: '12px', color: '#888' }}>KM/H</span>
          </div>
          <div style={{ fontSize: '10px', color: '#92140c', marginTop: '4px' }}>DELTA: -0.042s</div>
        </div>
        <div>
          <div style={{ fontSize: '9px', color: '#888', letterSpacing: '0.1em' }}>GEAR / RPM</div>
          <div style={{ fontSize: '32px', fontWeight: 'bold', color: '#92140c', lineHeight: 1 }}>
            7 <span style={{ fontSize: '12px', color: '#888' }}>11,850 RPM</span>
          </div>
          <div style={{ width: '100%', height: '4px', background: '#222', borderRadius: '2px', marginTop: '8px', overflow: 'hidden' }}>
            <div style={{ width: '84%', height: '100%', background: 'linear-gradient(90deg, #2bb673, #d48a37, #92140c)' }} />
          </div>
        </div>
      </div>

      {/* Live Throttle/Brake Telemetry Graph */}
      <div style={{ flex: 1, minHeight: '80px', position: 'relative' }}>
        <svg width="100%" height="100%" viewBox="0 0 340 80" preserveAspectRatio="none">
          <defs>
            <linearGradient id="telemetryGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#92140c" stopOpacity="0.4" />
              <stop offset="100%" stopColor="#92140c" stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <path d="M 0 60 Q 40 50, 80 15 T 160 25 T 240 55 T 300 10 L 340 12 L 340 80 L 0 80 Z" fill="url(#telemetryGrad)" />
          <path d="M 0 60 Q 40 50, 80 15 T 160 25 T 240 55 T 300 10 L 340 12" fill="none" stroke="#92140c" strokeWidth="2.5" />
          {/* Brake spikes */}
          <path d="M 0 80 L 70 80 L 75 40 L 85 80 L 220 80 L 225 35 L 235 80 L 340 80" fill="none" stroke="#fff8f0" strokeWidth="1.5" strokeDasharray="3 2" />
        </svg>
      </div>

      {/* Footer Metrics */}
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9px', color: '#888', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '8px' }}>
        <span>TYRE: S1 98°C // S2 101°C</span>
        <span>LATERAL G: 4.8G</span>
      </div>
    </div>
  )
}

export function ResonixGraphic() {
  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: '#121216',
      borderRadius: '8px',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      border: '1px solid rgba(146, 20, 12, 0.35)',
      fontFamily: 'monospace',
      color: '#fff8f0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' }}>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ background: '#92140c', color: '#fff', fontSize: '9px', fontWeight: 'bold', padding: '2px 6px', borderRadius: '2px' }}>RESONIX DSP</span>
          <span style={{ fontSize: '10px', color: '#888' }}>C++ / JUCE AUDIO ENGINE</span>
        </div>
        <span style={{ fontSize: '10px', color: '#d48a37' }}>128.00 BPM • 4/4</span>
      </div>

      {/* Synthesizer Waveform Visualizer */}
      <div style={{ height: '55px', background: '#0a0a0d', borderRadius: '4px', padding: '8px', display: 'flex', alignItems: 'center', border: '1px solid rgba(255,255,255,0.05)' }}>
        <svg width="100%" height="100%" viewBox="0 0 320 40" preserveAspectRatio="none">
          <path
            d="M 0 20 Q 20 0, 40 20 T 80 20 T 120 5 T 160 35 T 200 20 T 240 2 T 280 38 T 320 20"
            fill="none"
            stroke="#92140c"
            strokeWidth="2"
          />
        </svg>
      </div>

      {/* 16-Step Drum Sequencer Grid */}
      <div>
        <div style={{ fontSize: '9px', color: '#888', marginBottom: '6px', letterSpacing: '0.1em' }}>STEP SEQUENCER (16 STEPS)</div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(16, 1fr)', gap: '4px' }}>
          {Array.from({ length: 16 }).map((_, i) => {
            const isActive = i % 4 === 0 || i === 2 || i === 10 || i === 14
            return (
              <div
                key={i}
                style={{
                  height: '24px',
                  borderRadius: '2px',
                  background: isActive ? '#92140c' : '#1e1e24',
                  boxShadow: isActive ? '0 0 8px rgba(146, 20, 12, 0.6)' : 'none',
                  border: i % 4 === 0 ? '1px solid rgba(255, 248, 240, 0.3)' : '1px solid transparent'
                }}
              />
            )
          })}
        </div>
      </div>

      {/* Knob & Channel Status */}
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9px', color: '#888', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '8px' }}>
        <span>CUTOFF: 2.4 kHz</span>
        <span>RESONANCE: 68%</span>
        <span>BUFFER: 64 SAMPLES (1.4ms)</span>
      </div>
    </div>
  )
}

export function AuraLearnGraphic() {
  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: '#121216',
      borderRadius: '8px',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      border: '1px solid rgba(146, 20, 12, 0.35)',
      fontFamily: 'monospace',
      color: '#fff8f0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' }}>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ background: '#92140c', color: '#fff', fontSize: '9px', fontWeight: 'bold', padding: '2px 6px', borderRadius: '2px' }}>AURALEARN</span>
          <span style={{ fontSize: '10px', color: '#888' }}>DUAL-INTERFACE ADAPTIVE LMS</span>
        </div>
        <span style={{ fontSize: '10px', color: '#2bb673' }}>AI ADAPTIVE: ACTIVE</span>
      </div>

      {/* Dual Interface Visual (Student vs Teacher perspective) */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
        <div style={{ background: '#18181f', padding: '10px', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ fontSize: '9px', color: '#92140c', fontWeight: 'bold' }}>STUDENT VIEW</div>
          <div style={{ fontSize: '13px', color: '#fff8f0', marginTop: '4px' }}>Mastery Radar: 94.2%</div>
          <div style={{ fontSize: '9px', color: '#888', marginTop: '2px' }}>Personalized Cognitive Path</div>
        </div>
        <div style={{ background: '#18181f', padding: '10px', borderRadius: '4px', border: '1px solid rgba(255,255,255,0.06)' }}>
          <div style={{ fontSize: '9px', color: '#d48a37', fontWeight: 'bold' }}>INSTRUCTOR VIEW</div>
          <div style={{ fontSize: '13px', color: '#fff8f0', marginTop: '4px' }}>Class Cohort: 128</div>
          <div style={{ fontSize: '9px', color: '#888', marginTop: '2px' }}>Real-time Attrition Alerts: 0</div>
        </div>
      </div>

      {/* Knowledge Graph Nodes */}
      <div style={{ height: '60px', position: 'relative', background: '#0d0d12', borderRadius: '4px', overflow: 'hidden' }}>
        <svg width="100%" height="100%" viewBox="0 0 300 60">
          <line x1="30" y1="30" x2="100" y2="20" stroke="#444" strokeWidth="1" />
          <line x1="100" y1="20" x2="180" y2="40" stroke="#92140c" strokeWidth="2" />
          <line x1="180" y1="40" x2="260" y2="25" stroke="#92140c" strokeWidth="2" />
          <circle cx="30" cy="30" r="5" fill="#555" />
          <circle cx="100" cy="20" r="7" fill="#92140c" />
          <circle cx="180" cy="40" r="8" fill="#2bb673" />
          <circle cx="260" cy="25" r="6" fill="#d48a37" />
        </svg>
      </div>

      {/* Footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9px', color: '#888', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '8px' }}>
        <span>ALGORITHM: DKT (DEEP KNOWLEDGE TRACING)</span>
        <span>LATENCY: 42ms</span>
      </div>
    </div>
  )
}

export function CelestialGraphic() {
  return (
    <div style={{
      width: '100%',
      height: '100%',
      background: '#0c0c10',
      borderRadius: '8px',
      padding: '20px',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'space-between',
      border: '1px solid rgba(146, 20, 12, 0.35)',
      fontFamily: 'monospace',
      color: '#fff8f0',
      position: 'relative',
      overflow: 'hidden'
    }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(255,255,255,0.1)', paddingBottom: '10px' }}>
        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
          <span style={{ background: '#92140c', color: '#fff', fontSize: '9px', fontWeight: 'bold', padding: '2px 6px', borderRadius: '2px' }}>CELESTIAL</span>
          <span style={{ fontSize: '10px', color: '#888' }}>EPHEMERIS & LUNAR ALMANAC</span>
        </div>
        <span style={{ fontSize: '10px', color: '#888' }}>EPOCH J2000.0</span>
      </div>

      {/* Moon Phase & Star Coordinates */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '20px', margin: '8px 0' }}>
        {/* Rendered Moon Phase */}
        <div style={{ width: '64px', height: '64px', borderRadius: '50%', background: '#1a1a24', position: 'relative', overflow: 'hidden', flexShrink: 0, border: '1px solid rgba(255,255,255,0.2)' }}>
          <div style={{
            position: 'absolute',
            inset: 0,
            borderRadius: '50%',
            background: 'radial-gradient(circle at 35% 35%, #fff8f0 0%, #d4caa8 60%, transparent 100%)',
            clipPath: 'ellipse(42% 50% at 55% 50%)'
          }} />
        </div>

        <div>
          <div style={{ fontSize: '9px', color: '#888', letterSpacing: '0.1em' }}>LUNAR PHASE</div>
          <div style={{ fontSize: '16px', fontWeight: 'bold', color: '#fff8f0' }}>Waxing Gibbous 82.4%</div>
          <div style={{ fontSize: '10px', color: '#92140c', marginTop: '2px' }}>NEXT APOGEE: 405,820 KM</div>
        </div>
      </div>

      {/* Constellation Sky Grid */}
      <div style={{ height: '50px', border: '1px solid rgba(255,255,255,0.06)', borderRadius: '4px', position: 'relative', background: 'radial-gradient(circle at center, rgba(146, 20, 12, 0.15) 0%, transparent 80%)' }}>
        <svg width="100%" height="100%" viewBox="0 0 300 50">
          <circle cx="40" cy="15" r="1.5" fill="#fff" />
          <circle cx="90" cy="35" r="2" fill="#fff" />
          <circle cx="160" cy="18" r="2.5" fill="#fff" />
          <circle cx="230" cy="40" r="1.5" fill="#fff" />
          <line x1="40" y1="15" x2="90" y2="35" stroke="rgba(255,248,240,0.2)" strokeWidth="0.8" strokeDasharray="2 2" />
          <line x1="90" y1="35" x2="160" y2="18" stroke="rgba(255,248,240,0.2)" strokeWidth="0.8" strokeDasharray="2 2" />
        </svg>
      </div>

      {/* Footer */}
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '9px', color: '#888', borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: '8px' }}>
        <span>RA: 05h 35m 17s</span>
        <span>DEC: -05° 23′ 28″ (ORION)</span>
      </div>
    </div>
  )
}
