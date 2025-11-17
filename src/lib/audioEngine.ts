import * as Tone from 'tone';
import { AudioEffects } from '../types';
import { debug } from '../lib/supabase';

export class AudioEngine {
  private players: Map<string, Tone.Player> = new Map();
  private buffers: Map<string, AudioBuffer> = new Map();
  private effectsChains: Map<string, EffectsChain> = new Map();
  private recorder: Tone.Recorder | null = null;
  private microphone: Tone.UserMedia | null = null;
  public currentTime = 0;
  private rafId: number | null = null;
  private started = false;

  constructor() {
    // Initialize Tone.js
    Tone.getContext().lookAhead = 0.1;
  }

  async initialize() {
    // Do not auto-start AudioContext here; must be started after user gesture.
    debug.log('AudioEngine', { action: 'initialize', state: Tone.getContext().state });
  }

  async ensureStarted() {
    if (this.started) return;
    try {
      await Tone.start();
      this.started = true;
      debug.log('AudioEngine', { action: 'ensureStarted', state: Tone.getContext().state });
    } catch (err) {
      debug.error('AudioEngine', { action: 'ensureStarted', message: 'Failed to start audio context', error: err });
      throw err;
    }
  }

  async loadAudioFile(id: string, url: string, audioBuffer?: AudioBuffer): Promise<void> {
    try {
      // If we received an AudioBuffer already (decoded), use it and avoid re-fetching signed URL
      let objectUrl: string | null = null;
      if (audioBuffer) {
        // Create a blob from AudioBuffer
        const numberOfChannels = audioBuffer.numberOfChannels;
        const length = audioBuffer.length * numberOfChannels * 2;
        const buffer = new ArrayBuffer(44 + length);
        const view = new DataView(buffer);
        // WAV header
        function writeString(view: DataView, offset: number, string: string) {
          for (let i = 0; i < string.length; i++) {
            view.setUint8(offset + i, string.charCodeAt(i));
          }
        }
        writeString(view, 0, 'RIFF');
        view.setUint32(4, 36 + length, true);
        writeString(view, 8, 'WAVE');
        writeString(view, 12, 'fmt ');
        view.setUint32(16, 16, true);
        view.setUint16(20, 1, true);
        view.setUint16(22, numberOfChannels, true);
        view.setUint32(24, audioBuffer.sampleRate, true);
        view.setUint32(28, audioBuffer.sampleRate * numberOfChannels * 2, true);
        view.setUint16(32, numberOfChannels * 2, true);
        view.setUint16(34, 16, true);
        writeString(view, 36, 'data');
        view.setUint32(40, length, true);

        // Write audio data
        let offset = 44;
        for (let i = 0; i < audioBuffer.length; i++) {
          for (let channel = 0; channel < numberOfChannels; channel++) {
            const sample = Math.max(-1, Math.min(1, audioBuffer.getChannelData(channel)[i]));
            view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7fff, true);
            offset += 2;
          }
        }

        const wavBlob = new Blob([buffer], { type: 'audio/wav' });
        objectUrl = URL.createObjectURL(wavBlob);
      } else {
        // Fetch the signed URL and convert to object URL to avoid encoding/CORS issues
        const resp = await fetch(url);
        if (!resp.ok) throw new Error(`Failed to fetch audio: ${resp.status}`);
        const blob = await resp.blob();
        objectUrl = URL.createObjectURL(blob);
        try {
          // attempt to decode and cache audioBuffer
          const arrayBuffer = await blob.arrayBuffer();
          const ac = new (window.AudioContext || (window as any).webkitAudioContext)();
          const decoded = await ac.decodeAudioData(arrayBuffer);
          this.buffers.set(id, decoded);
        } catch (err) {
          // decoding optional; Tone.Player will attempt to decode when loading
        }
      }

      const player = new Tone.Player(objectUrl).toDestination();
      await player.load(objectUrl);
      this.players.set(id, player);

      debug.log('AudioEngine', { action: 'loadAudioFile', id, url, duration: player.buffer?.duration });
    } catch (error) {
      debug.error('AudioEngine', error);
      throw error;
    }
  }

  getAudioBuffer(id: string): AudioBuffer | undefined {
    return this.buffers.get(id);
  }

  play() {
    debug.log('AudioEngine', { action: 'play', currentTime: this.currentTime, players: this.players.size });
    
    // Ensure transport starts at currentTime (seek should set this.currentTime)
    Tone.getTransport().seconds = this.currentTime;
    // Start transport and sync all players
    Tone.getTransport().start();
    
    this.players.forEach((player, id) => {
      if (player.loaded && player.buffer) {
        player.sync().start(0);
        debug.log('AudioEngine', { action: 'startPlayer', id, duration: player.buffer.duration });
      }
    });

    this.startTimeTracking();
  }

  pause() {
    debug.log('AudioEngine', { action: 'pause', currentTime: this.currentTime });
    Tone.getTransport().pause();
    this.players.forEach(player => {
      player.unsync().stop();
    });
    this.stopTimeTracking();
  }

  stop() {
    debug.log('AudioEngine', { action: 'stop' });
    Tone.getTransport().stop();
    Tone.getTransport().seconds = 0;
    this.players.forEach(player => {
      player.unsync().stop();
    });
    this.currentTime = 0;
    this.stopTimeTracking();
  }

  seek(time: number) {
    debug.log('AudioEngine', { action: 'seek', time });
    this.currentTime = time;
    Tone.getTransport().seconds = time;
  }

  async startRecording(): Promise<void> {
    try {
      debug.log('AudioEngine', { action: 'startRecording' });
      
      if (!this.microphone) {
        this.microphone = new Tone.UserMedia();
        await this.microphone.open();
      }

      this.recorder = new Tone.Recorder();
      this.microphone.connect(this.recorder);
      this.recorder.start();
    } catch (error) {
      debug.error('AudioEngine', error);
      throw error;
    }
  }

  async stopRecording(): Promise<Blob> {
    try {
      debug.log('AudioEngine', { action: 'stopRecording' });
      
      if (!this.recorder) {
        throw new Error('Recorder not initialized');
      }

      const recording = await this.recorder.stop();
      
      if (this.microphone) {
        this.microphone.close();
      }

      return recording;
    } catch (error) {
      debug.error('AudioEngine', error);
      throw error;
    }
  }

  applyEffects(trackId: string, effects: AudioEffects) {
    debug.log('AudioEngine', { action: 'applyEffects', trackId, effects });
    
    let chain = this.effectsChains.get(trackId);
    if (!chain) {
      chain = new EffectsChain();
      this.effectsChains.set(trackId, chain);
    }

    chain.update(effects);

    const player = this.players.get(trackId);
    if (player) {
      player.disconnect();
      const effectsNodes = chain.getChain();
      if (effectsNodes.length > 0) {
        player.connect(effectsNodes[0]);
        // Chain the effects
        for (let i = 0; i < effectsNodes.length - 1; i++) {
          effectsNodes[i].connect(effectsNodes[i + 1]);
        }
        // Connect last effect to destination
        effectsNodes[effectsNodes.length - 1].toDestination();
      } else {
        player.toDestination();
      }
    }
  }

  setVolume(trackId: string, volume: number) {
    const player = this.players.get(trackId);
    if (player) {
      player.volume.value = Tone.gainToDb(volume);
    }
  }

  private startTimeTracking() {
    const updateTime = () => {
      this.currentTime = Tone.getTransport().seconds;
      this.rafId = requestAnimationFrame(updateTime);
    };
    updateTime();
  }

  private stopTimeTracking() {
    if (this.rafId !== null) {
      cancelAnimationFrame(this.rafId);
      this.rafId = null;
    }
  }

  dispose() {
    this.stopTimeTracking();
    this.players.forEach(player => player.dispose());
    this.effectsChains.forEach(chain => chain.dispose());
    this.microphone?.close();
    this.recorder?.dispose();
    Tone.getTransport().stop();
  }
}

class EffectsChain {
  private reverb: Tone.Reverb;
  private eq3: Tone.EQ3;
  private compressor: Tone.Compressor;
  private pitchShift: Tone.PitchShift;
  private activeEffects: Tone.ToneAudioNode[] = [];

  constructor() {
    this.reverb = new Tone.Reverb({ decay: 2.5, wet: 0 });
    this.eq3 = new Tone.EQ3({ low: 0, mid: 0, high: 0 });
    this.compressor = new Tone.Compressor({ threshold: -30, ratio: 4 });
    this.pitchShift = new Tone.PitchShift({ pitch: 0, wet: 0 });
  }

  update(effects: AudioEffects) {
    this.activeEffects = [];

    if (effects.eq?.enabled) {
      this.eq3.low.value = effects.eq.low;
      this.eq3.mid.value = effects.eq.mid;
      this.eq3.high.value = effects.eq.high;
      this.activeEffects.push(this.eq3);
    }

    if (effects.compression?.enabled) {
      this.compressor.threshold.value = effects.compression.threshold;
      this.compressor.ratio.value = effects.compression.ratio;
      this.activeEffects.push(this.compressor);
    }

    if (effects.autotune?.enabled) {
      this.pitchShift.pitch = 0; // Basic pitch correction
      this.pitchShift.wet.value = effects.autotune.strength;
      this.activeEffects.push(this.pitchShift);
    }

    if (effects.reverb?.enabled) {
      this.reverb.decay = effects.reverb.decay;
      this.reverb.wet.value = effects.reverb.wet;
      this.activeEffects.push(this.reverb);
    }
  }

  getChain(): Tone.ToneAudioNode[] {
    return this.activeEffects;
  }

  dispose() {
    this.reverb.dispose();
    this.eq3.dispose();
    this.compressor.dispose();
    this.pitchShift.dispose();
  }
}

export const audioEngine = new AudioEngine();
