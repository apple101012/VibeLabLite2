import React, { useState, useEffect } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useAuth } from '../contexts/AuthContext';
import { Toolbar } from './Toolbar';
import { Timeline } from './Timeline';
import { RightPanel } from './RightPanel';
import { audioEngine } from '../lib/audioEngine';
import { Track, Region, AudioEffects } from '../types';
import { supabase, debug } from '../lib/supabase';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';
import { exportProject } from '../lib/exportUtils';

export const Studio: React.FC = () => {
  const { theme } = useTheme();
  const { user, actingAsUserId } = useAuth();
  const [tracks, setTracks] = useState<Track[]>([]);
  const [regions, setRegions] = useState<Map<string, Region[]>>(new Map());
  const [currentProjectId, setCurrentProjectId] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [selectedTrackId, setSelectedTrackId] = useState<string | null>(null);
  const [lyrics, setLyrics] = useState('');

  const effectiveUserId = actingAsUserId || user?.id;

  useEffect(() => {
    audioEngine.initialize();
    loadProject();

    return () => {
      audioEngine.dispose();
    };
  }, [effectiveUserId]);

  // Sync playhead with audio engine
  useEffect(() => {
    if (!isPlaying) return;
    
    const intervalId = setInterval(() => {
      setCurrentTime(audioEngine.currentTime);
    }, 50);

    return () => clearInterval(intervalId);
  }, [isPlaying]);

  const loadProject = async () => {
    if (!effectiveUserId) return;

    try {
      // Load the latest project or create a new one
      const { data: projects } = await supabase
        .from('projects')
        .select('*')
        .eq('user_id', effectiveUserId)
        .order('updated_at', { ascending: false })
        .limit(1);

      if (projects && projects.length > 0) {
        const project = projects[0];
        setCurrentProjectId(project.id);
        setLyrics(project.lyrics || '');

        // Load tracks
        const { data: tracksData } = await supabase
          .from('tracks')
          .select('*')
          .eq('project_id', project.id);

        if (tracksData) {
          setTracks(tracksData);

          // Load regions for each track
          const regionsMap = new Map<string, Region[]>();
          for (const track of tracksData) {
            const { data: regionsData } = await supabase
              .from('regions')
              .select('*')
              .eq('track_id', track.id);

            if (regionsData) {
              regionsMap.set(track.id, regionsData);
              
              // Load audio files into engine
              for (const region of regionsData) {
                if (region.file_path) {
                  try {
                    // Get signed URL for authenticated access
                    const { data: signedUrlData, error: urlError } = await supabase.storage
                      .from('audio-files')
                      .createSignedUrl(region.file_path, 3600); // 1 hour expiry
                    
                    if (urlError || !signedUrlData?.signedUrl) {
                      console.error('Failed to get signed URL:', urlError);
                      continue;
                    }

                    // Fetch and decode audio
                    const response = await fetch(signedUrlData.signedUrl);
                    if (!response.ok) {
                      console.error('Failed to fetch audio:', response.status);
                      continue;
                    }
                    
                    const arrayBuffer = await response.arrayBuffer();
                    const audioContext = new AudioContext();
                    const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
                    await audioEngine.loadAudioFile(region.id, signedUrlData.signedUrl, audioBuffer);
                  } catch (err) {
                    console.error('Failed to load audio:', err);
                  }
                }
              }
            }
          }
          setRegions(regionsMap);
        }

        debug.log('Studio', { action: 'loadProject', projectId: project.id });
      } else {
        // Create a new project
        await createNewProject();
      }
    } catch (error) {
      debug.error('Studio', error);
    }
  };

  const createNewProject = async () => {
    if (!effectiveUserId) return;

    try {
      const { data, error } = await supabase
        .from('projects')
        .insert({
          user_id: effectiveUserId,
          name: `Project ${new Date().toLocaleDateString()}`,
          lyrics: '',
        })
        .select()
        .single();

      if (error) throw error;
      if (data) {
        setCurrentProjectId(data.id);
        debug.log('Studio', { action: 'createNewProject', projectId: data.id });
      }
    } catch (error) {
      debug.error('Studio', error);
    }
  };

  const handlePlay = async () => {
    try {
      await audioEngine.ensureStarted();
    } catch (err) {
      // If audio context couldn't start, bail out
      console.error('Audio context start failed', err);
      return;
    }

    if (isPlaying) {
      audioEngine.pause();
      setIsPlaying(false);
    } else {
      audioEngine.play();
      setIsPlaying(true);
    }
  };

  // When user moves the timeline, update currentTime and seek transport
  const handleTimeChange = (time: number) => {
    setCurrentTime(time);
    try {
      audioEngine.seek(time);
    } catch (err) {
      console.error('Seek failed', err);
    }
  };

  const handleStop = () => {
    audioEngine.stop();
    setIsPlaying(false);
    setCurrentTime(0);
  };

  const handleRecord = async () => {
    if (isRecording) {
      const blob = await audioEngine.stopRecording();
      setIsRecording(false);
      
      // Save the recording
      if (currentProjectId) {
        // Use selected track or create a new one
        let trackId = selectedTrackId;
        if (!trackId) {
          // Create a new vocal track
          const { data: newTrack } = await supabase
            .from('tracks')
            .insert({
              project_id: currentProjectId,
              type: 'vocal',
              position: tracks.length,
            })
            .select()
            .single();
          
          if (newTrack) {
            trackId = newTrack.id;
            setSelectedTrackId(trackId);
          }
        }
        
        if (trackId) {
          await saveRecording(blob, trackId);
        }
      }
    } else {
      await audioEngine.startRecording();
      setIsRecording(true);
    }
  };

  const saveRecording = async (blob: Blob, trackId: string) => {
    if (!currentProjectId) return;

    try {
      const filename = `recording_${Date.now()}.wav`;
      const filepath = `${effectiveUserId}/${currentProjectId}/${filename}`;

      // Upload to Supabase Storage
      const { error: uploadError } = await supabase.storage
        .from('audio-files')
        .upload(filepath, blob);

      if (uploadError) throw uploadError;

      // Create region entry
      const { error: regionError } = await supabase
        .from('regions')
        .insert({
          track_id: trackId,
          file_path: filepath,
          start_time: currentTime,
          duration: 10, // Will be calculated from blob
          trim_start: 0,
          trim_end: 0,
        });

      if (regionError) throw regionError;

      debug.log('Studio', { action: 'saveRecording', filepath });
      await loadProject(); // Reload to show new region
    } catch (error) {
      debug.error('Studio', error);
    }
  };

  const handleAddTrack = async () => {
    if (!currentProjectId) return;

    try {
      const { data: trackData, error: trackError } = await supabase
        .from('tracks')
        .insert({
          project_id: currentProjectId,
          type: 'vocal',
          file_path: '',
          position: tracks.length,
        })
        .select()
        .single();

      if (trackError) throw trackError;

      debug.log('Studio', { action: 'addTrack', trackId: trackData?.id });
      await loadProject();
    } catch (error) {
      debug.error('Studio', error);
    }
  };

  const handleImportBeat = async (file: File) => {
    if (!currentProjectId) return;

    try {
      const filepath = `${effectiveUserId}/${currentProjectId}/${file.name}`;

      // Upload to storage
      const { error: uploadError } = await supabase.storage
        .from('audio-files')
        .upload(filepath, file);

      if (uploadError) throw uploadError;

      // Get audio duration
      const audioContext = new AudioContext();
      const arrayBuffer = await file.arrayBuffer();
      const audioBuffer = await audioContext.decodeAudioData(arrayBuffer);
      const duration = audioBuffer.duration;

      // Create track
      const { data: trackData, error: trackError } = await supabase
        .from('tracks')
        .insert({
          project_id: currentProjectId,
          type: 'beat',
          file_path: filepath,
          position: tracks.length,
        })
        .select()
        .single();

      if (trackError) throw trackError;

      // Create region
      if (trackData) {
        const { data: regionData } = await supabase.from('regions').insert({
          track_id: trackData.id,
          file_path: filepath,
          start_time: 0,
          duration: duration,
          trim_start: 0,
          trim_end: 0,
        }).select().single();

        // Get signed URL and load into audio engine
        if (regionData) {
          const { data: signedUrlData } = await supabase.storage
            .from('audio-files')
            .createSignedUrl(filepath, 3600);
          
          if (signedUrlData?.signedUrl) {
            await audioEngine.loadAudioFile(regionData.id, signedUrlData.signedUrl, audioBuffer);
          }
        }
      }

      debug.log('Studio', { action: 'importBeat', filepath, duration });
      await loadProject();
    } catch (error) {
      debug.error('Studio', error);
    }
  };

  const handleSaveProject = async () => {
    if (!currentProjectId) return;

    try {
      await supabase
        .from('projects')
        .update({
          lyrics,
          updated_at: new Date().toISOString(),
        })
        .eq('id', currentProjectId);

      debug.log('Studio', { action: 'saveProject', projectId: currentProjectId });
    } catch (error) {
      debug.error('Studio', error);
    }
  };

  const handleEffectsChange = (effects: AudioEffects) => {
    if (selectedTrackId) {
      audioEngine.applyEffects(selectedTrackId, effects);
    }
  };

  const handleExport = async () => {
    if (!currentProjectId) return;

    try {
      debug.log('Studio', { action: 'export', projectId: currentProjectId });
      
      // Get project data
      const { data: project } = await supabase
        .from('projects')
        .select('*')
        .eq('id', currentProjectId)
        .single();

      // Collect audio files
      const audioFiles = new Map<string, Blob>();
      
      // For now, create a simple export
      const projectData = {
        project,
        tracks,
        regions: Array.from(regions.entries()),
        lyrics,
      };

      const blob = await exportProject(projectData, audioFiles);
      
      // Download the file
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `${project?.name || 'project'}.vibeproject`;
      a.click();
      URL.revokeObjectURL(url);

      debug.log('Studio', { action: 'exportComplete' });
    } catch (error) {
      debug.error('Studio', error);
    }
  };

  // Keyboard shortcuts
  useKeyboardShortcuts({
    onPlay: handlePlay,
    onStop: handleStop,
    onRecord: handleRecord,
    onSave: handleSaveProject,
    onMoveCursorLeft: () => setCurrentTime(Math.max(0, currentTime - 1)),
    onMoveCursorRight: () => setCurrentTime(currentTime + 1),
  });

  return (
    <div 
      className="h-screen flex flex-col overflow-hidden"
      style={{ background: theme.colors.background }}
    >
      <Toolbar
        isPlaying={isPlaying}
        isRecording={isRecording}
        onPlay={handlePlay}
        onStop={handleStop}
        onRecord={handleRecord}
        onImport={handleImportBeat}
        onSave={handleSaveProject}
        onExport={handleExport}
        onAddTrack={handleAddTrack}
      />
      
      <div className="flex-1 flex overflow-hidden">
        <div className="flex-1 overflow-auto">
          <Timeline
            tracks={tracks}
            regions={regions}
            currentTime={currentTime}
            onTimeChange={handleTimeChange}
            onTrackSelect={setSelectedTrackId}
            selectedTrackId={selectedTrackId}
          />
        </div>

        <RightPanel
          lyrics={lyrics}
          onLyricsChange={setLyrics}
          onEffectsChange={handleEffectsChange}
        />
      </div>
    </div>
  );
};
