// Web Audio API soundscape & tactile UI click engine (zero external audio assets)

class SoundEngine {
  private ctx: AudioContext | null = null
  private enabled = true
  private ambientOn = false
  private droneOsc1: OscillatorNode | null = null
  private droneOsc2: OscillatorNode | null = null
  private droneGain: GainNode | null = null

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined' || !this.enabled) return null
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!AudioCtx) return null
      this.ctx = new AudioCtx()
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume()
    }
    return this.ctx
  }

  public isEnabled(): boolean {
    return this.enabled
  }

  public isAmbientOn(): boolean {
    return this.ambientOn
  }

  public toggleAmbient(): boolean {
    if (this.ambientOn) {
      this.stopAmbient()
      return false
    }
    this.startAmbient()
    return true
  }

  public startAmbient(): void {
    this.enabled = true
    const ctx = this.ensureContext()
    if (!ctx || this.ambientOn) return

    const now = ctx.currentTime
    const gain = ctx.createGain()
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.setValueAtTime(320, now)

    const osc1 = ctx.createOscillator()
    osc1.type = 'sine'
    osc1.frequency.setValueAtTime(110, now) // A2 warm sub drone

    const osc2 = ctx.createOscillator()
    osc2.type = 'triangle'
    osc2.frequency.setValueAtTime(164.81, now) // E3 fifth harmonic

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.linearRampToValueAtTime(0.035, now + 0.8)

    osc1.connect(filter)
    osc2.connect(filter)
    filter.connect(gain)
    gain.connect(ctx.destination)

    osc1.start(now)
    osc2.start(now)

    this.droneOsc1 = osc1
    this.droneOsc2 = osc2
    this.droneGain = gain
    this.ambientOn = true
    this.playTone(440, 0.16, 0.035)
  }

  public stopAmbient(): void {
    if (!this.ctx || !this.ambientOn) {
      this.ambientOn = false
      return
    }
    const now = this.ctx.currentTime
    if (this.droneGain) {
      this.droneGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.35)
    }
    const o1 = this.droneOsc1
    const o2 = this.droneOsc2
    setTimeout(() => {
      try {
        o1?.stop()
        o2?.stop()
      } catch {
        // Ignore already stopped oscillators
      }
    }, 380)
    this.droneOsc1 = null
    this.droneOsc2 = null
    this.droneGain = null
    this.ambientOn = false
  }

  public setEnabled(next: boolean): void {
    this.enabled = next
    if (!next) this.stopAmbient()
  }

  public playTone(freq = 440, duration = 0.16, peakGain = 0.04): void {
    const ctx = this.ensureContext()
    if (!ctx) return

    const now = ctx.currentTime
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()

    osc.type = 'sine'
    osc.frequency.setValueAtTime(freq, now)

    gain.gain.setValueAtTime(0.0001, now)
    gain.gain.linearRampToValueAtTime(peakGain, now + 0.012)
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(now)
    osc.stop(now + duration + 0.02)
  }

  public playCoreChord(): void {
    this.playTone(440, 0.3, 0.04)
    setTimeout(() => this.playTone(554.37, 0.3, 0.03), 45)
    setTimeout(() => this.playTone(659.25, 0.35, 0.03), 90)
  }
}

export const soundEngine = new SoundEngine()
