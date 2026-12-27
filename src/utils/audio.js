// Synthesized Web Audio feedback (zero external audio file dependencies)
class SoundManager {
  constructor() {
    this.ctx = null
    this.enabled = false
  }

  init() {
    if (!this.ctx && typeof window !== 'undefined') {
      const AudioContext = window.AudioContext || window.webkitAudioContext
      if (AudioContext) {
        this.ctx = new AudioContext()
      }
    }
  }

  toggle() {
    this.init()
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume()
    }
    this.enabled = !this.enabled
    if (this.enabled) {
      this.playBlip(600, 0.05)
    }
    return this.enabled
  }

  playBlip(freq = 440, duration = 0.04) {
    if (!this.enabled || !this.ctx) return
    try {
      if (this.ctx.state === 'suspended') this.ctx.resume()
      const osc = this.ctx.createOscillator()
      const gain = this.ctx.createGain()
      osc.type = 'sine'
      osc.frequency.setValueAtTime(freq, this.ctx.currentTime)
      osc.frequency.exponentialRampToValueAtTime(freq * 0.5, this.ctx.currentTime + duration)

      gain.gain.setValueAtTime(0.04, this.ctx.currentTime)
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + duration)

      osc.connect(gain)
      gain.connect(this.ctx.destination)

      osc.start()
      osc.stop(this.ctx.currentTime + duration)
    } catch (e) {
      // Audio fallback silent
    }
  }

  playClick() {
    this.playBlip(880, 0.03)
  }

  playHover() {
    this.playBlip(480, 0.02)
  }

  playChord() {
    if (!this.enabled || !this.ctx) return
    ;[330, 440, 550].forEach((freq, idx) => {
      setTimeout(() => this.playBlip(freq, 0.08), idx * 30)
    })
  }
}

export const sound = new SoundManager()
