import JSZip from 'jszip';
import { debug } from './supabase';

export async function exportToMP3(audioBuffer: AudioBuffer): Promise<Blob> {
  try {
    debug.log('Export', { action: 'exportToMP3', duration: audioBuffer.duration });
    
    const channels = audioBuffer.numberOfChannels;
    const sampleRate = audioBuffer.sampleRate;
    const samples = audioBuffer.getChannelData(0); // Mono for simplicity
    
    // Dynamically import lamejs to ensure Vite resolves a compatible ESM wrapper
    const lameMod = await import('lamejs');
    // Resolve possible export shapes from commonjs/esm builds
    const Mp3Encoder: any = (lameMod as any).Mp3Encoder ?? (lameMod as any).default?.Mp3Encoder ?? (lameMod as any).default ?? (lameMod as any);
    const mp3encoder = new Mp3Encoder(channels, sampleRate, 128);
    const mp3Data: BlobPart[] = [];
    
    const sampleBlockSize = 1152;
    for (let i = 0; i < samples.length; i += sampleBlockSize) {
      const sampleChunk = samples.subarray(i, i + sampleBlockSize);
      const mp3buf = mp3encoder.encodeBuffer(convertFloat32ToInt16(sampleChunk));
      if (mp3buf.length > 0) {
        mp3Data.push(mp3buf as unknown as BlobPart);
      }
    }
    
    const mp3buf = mp3encoder.flush();
    if (mp3buf.length > 0) {
      mp3Data.push(mp3buf as unknown as BlobPart);
    }
    
    const blob = new Blob(mp3Data, { type: 'audio/mp3' });
    debug.log('Export', { action: 'exportToMP3Complete', size: blob.size });
    return blob;
  } catch (error) {
    debug.error('Export', error);
    throw error;
  }
}

export async function exportToWAV(audioBuffer: AudioBuffer): Promise<Blob> {
  try {
    debug.log('Export', { action: 'exportToWAV', duration: audioBuffer.duration });
    
    const numberOfChannels = audioBuffer.numberOfChannels;
    const length = audioBuffer.length * numberOfChannels * 2;
    const buffer = new ArrayBuffer(44 + length);
    const view = new DataView(buffer);
    
    // WAV header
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
    const channelData: Float32Array[] = [];
    for (let i = 0; i < numberOfChannels; i++) {
      channelData.push(audioBuffer.getChannelData(i));
    }
    
    let offset = 44;
    for (let i = 0; i < audioBuffer.length; i++) {
      for (let channel = 0; channel < numberOfChannels; channel++) {
        const sample = Math.max(-1, Math.min(1, channelData[channel][i]));
        view.setInt16(offset, sample < 0 ? sample * 0x8000 : sample * 0x7FFF, true);
        offset += 2;
      }
    }
    
    const blob = new Blob([buffer], { type: 'audio/wav' });
    debug.log('Export', { action: 'exportToWAVComplete', size: blob.size });
    return blob;
  } catch (error) {
    debug.error('Export', error);
    throw error;
  }
}

export async function exportProject(
  projectData: any,
  audioFiles: Map<string, Blob>
): Promise<Blob> {
  try {
    debug.log('Export', { action: 'exportProject', filesCount: audioFiles.size });
    
    const zip = new JSZip();
    
    // Add project.json
    zip.file('project.json', JSON.stringify(projectData, null, 2));
    
    // Add audio files
    const audioFolder = zip.folder('audio');
    if (audioFolder) {
      audioFiles.forEach((blob, filename) => {
        audioFolder.file(filename, blob);
      });
    }
    
    const blob = await zip.generateAsync({ type: 'blob' });
    debug.log('Export', { action: 'exportProjectComplete', size: blob.size });
    return blob;
  } catch (error) {
    debug.error('Export', error);
    throw error;
  }
}

function writeString(view: DataView, offset: number, string: string) {
  for (let i = 0; i < string.length; i++) {
    view.setUint8(offset + i, string.charCodeAt(i));
  }
}

function convertFloat32ToInt16(buffer: Float32Array): Int16Array {
  const int16 = new Int16Array(buffer.length);
  for (let i = 0; i < buffer.length; i++) {
    const s = Math.max(-1, Math.min(1, buffer[i]));
    int16[i] = s < 0 ? s * 0x8000 : s * 0x7FFF;
  }
  return int16;
}
