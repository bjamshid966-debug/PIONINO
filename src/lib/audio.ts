// Web Audio API-based piano sound engine

class PianoAudioEngine {
  private audioContext: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private reverbNode: ConvolverNode | null = null;
  private activeOscillators: Map<string, { oscillator: OscillatorNode; gain: GainNode }> = new Map();
  private effects = {
    reverb: 0.3,
    chorus: 0,
    delay: 0,
    tremolo: 0,
  };
  private volume = 0.5;

  init() {
    if (!this.audioContext) {
      this.audioContext = new AudioContext();
      this.masterGain = this.audioContext.createGain();
      this.masterGain.gain.value = this.volume;
      this.masterGain.connect(this.audioContext.destination);
      this.setupReverb();
    }
    if (this.audioContext.state === 'suspended') {
      this.audioContext.resume();
    }
  }

  private setupReverb() {
    if (!this.audioContext || !this.masterGain) return;

    this.reverbNode = this.audioContext.createConvolver();
    const sampleRate = this.audioContext.sampleRate;
    const length = sampleRate * 2;
    const impulse = this.audioContext.createBuffer(2, length, sampleRate);

    for (let channel = 0; channel < 2; channel++) {
      const channelData = impulse.getChannelData(channel);
      for (let i = 0; i < length; i++) {
        channelData[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / length, 2);
      }
    }

    this.reverbNode.buffer = impulse;
    this.reverbNode.connect(this.masterGain);
  }

  playNote(note: string, frequency: number) {
    if (!this.audioContext || !this.masterGain) {
      this.init();
    }
    if (!this.audioContext || !this.masterGain) return;

    if (this.activeOscillators.has(note)) {
      return;
    }

    const oscillator = this.audioContext.createOscillator();
    const gainNode = this.audioContext.createGain();

    oscillator.type = 'triangle';
    oscillator.frequency.value = frequency;

    gainNode.gain.value = 0;
    gainNode.gain.linearRampToValueAtTime(0.5, this.audioContext.currentTime + 0.01);
    gainNode.gain.exponentialRampToValueAtTime(0.3, this.audioContext.currentTime + 0.1);

    oscillator.connect(gainNode);

    if (this.reverbNode && this.effects.reverb > 0) {
      const dryGain = this.audioContext.createGain();
      const wetGain = this.audioContext.createGain();
      dryGain.gain.value = 1 - this.effects.reverb;
      wetGain.gain.value = this.effects.reverb;

      gainNode.connect(dryGain);
      gainNode.connect(this.reverbNode);
      this.reverbNode.connect(wetGain);
      dryGain.connect(this.masterGain);
      wetGain.connect(this.masterGain);
    } else {
      gainNode.connect(this.masterGain);
    }

    oscillator.start();
    this.activeOscillators.set(note, { oscillator, gain: gainNode });
  }

  stopNote(note: string) {
    const active = this.activeOscillators.get(note);
    if (active && this.audioContext) {
      const { oscillator, gain } = active;
      gain.gain.exponentialRampToValueAtTime(0.001, this.audioContext.currentTime + 0.5);
      setTimeout(() => {
        oscillator.stop();
        oscillator.disconnect();
        gain.disconnect();
      }, 500);
      this.activeOscillators.delete(note);
    }
  }

  setVolume(value: number) {
    this.volume = Math.max(0, Math.min(1, value));
    if (this.masterGain) {
      this.masterGain.gain.value = this.volume;
    }
  }

  setEffect(effect: keyof typeof this.effects, value: number) {
    this.effects[effect] = Math.max(0, Math.min(1, value));
  }

  getEffects() {
    return { ...this.effects };
  }

  getVolume() {
    return this.volume;
  }
}

export const pianoAudio = new PianoAudioEngine();

export const NOTE_FREQUENCIES: Record<string, number> = {
  'C3': 130.81, 'C#3': 138.59, 'D3': 146.83, 'D#3': 155.56, 'E3': 164.81,
  'F3': 174.61, 'F#3': 185.00, 'G3': 196.00, 'G#3': 207.65, 'A3': 220.00,
  'A#3': 233.08, 'B3': 246.94,
  'C4': 261.63, 'C#4': 277.18, 'D4': 293.66, 'D#4': 311.13, 'E4': 329.63,
  'F4': 349.23, 'F#4': 369.99, 'G4': 392.00, 'G#4': 415.30, 'A4': 440.00,
  'A#4': 466.16, 'B4': 493.88,
  'C5': 523.25, 'C#5': 554.37, 'D5': 587.33, 'D#5': 622.25, 'E5': 659.25,
  'F5': 698.46, 'F#5': 739.99, 'G5': 783.99, 'G#5': 830.61, 'A5': 880.00,
  'A#5': 932.33, 'B5': 987.77, 'C6': 1046.50,
};

export const KEY_MAPPINGS: Record<string, string> = {
  'a': 'C4', 'w': 'C#4', 's': 'D4', 'e': 'D#4', 'd': 'E4',
  'f': 'F4', 't': 'F#4', 'g': 'G4', 'y': 'G#4', 'h': 'A4',
  'u': 'A#4', 'j': 'B4', 'k': 'C5', 'o': 'C#5', 'l': 'D5',
  'p': 'D#5', ';': 'E5',
  'z': 'C3', 'x': 'D3', 'c': 'E3', 'v': 'F3', 'b': 'G3',
  'n': 'A3', 'm': 'B3',
};
