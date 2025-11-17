import React, { useMemo } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { Track, Region } from '../types';
import { Waveform } from './Waveform';
import { audioEngine } from '../lib/audioEngine';

interface TimelineProps {
  tracks: Track[];
  regions: Map<string, Region[]>;
  currentTime: number;
  onTimeChange: (time: number) => void;
  onTrackSelect: (trackId: string) => void;
  selectedTrackId: string | null;
}

export const Timeline: React.FC<TimelineProps> = ({
  tracks,
  regions,
  currentTime,
  onTimeChange,
  onTrackSelect,
  selectedTrackId,
}) => {
  const { theme } = useTheme();

  // Calculate timeline duration based on all regions
  const timelineDuration = useMemo(() => {
    let maxDuration = 60; // Default minimum
    regions.forEach((trackRegions) => {
      trackRegions.forEach((region) => {
        const regionEnd = region.start_time + region.duration;
        if (regionEnd > maxDuration) {
          maxDuration = regionEnd;
        }
      });
    });
    return Math.ceil(maxDuration) + 10; // Add 10s padding
  }, [regions]);

  const handleTimelineClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const timelineWidth = rect.width;
    const newTime = (x / timelineWidth) * timelineDuration;
    onTimeChange(newTime);
  };

  const getTrackColor = (track: Track, index: number) => {
    if (track.type === 'beat') {
      return theme.colors.trackColors.beat;
    } else {
      return index === 0 
        ? theme.colors.trackColors.vocal1 
        : theme.colors.trackColors.vocal2;
    }
  };

  return (
    <div 
      className="h-full flex flex-col"
      style={{ background: theme.colors.background }}
    >
      {/* Timeline ruler */}
      <div 
        className="h-12 border-b flex items-center px-4 overflow-x-auto"
        style={{ 
          background: theme.colors.panel,
          borderColor: theme.colors.border,
        }}
      >
        <div className="flex gap-8 text-xs" style={{ color: theme.colors.textMuted }}>
          {Array.from({ length: Math.ceil(timelineDuration / 5) + 1 }, (_, i) => i * 5).map((second) => (
            <span key={second} className="whitespace-nowrap">{second}s</span>
          ))}
        </div>
      </div>

      {/* Tracks */}
      <div className="flex-1 relative overflow-auto">
        <div 
          className="absolute inset-0 cursor-pointer"
          onClick={handleTimelineClick}
        >
          {tracks.map((track, index) => {
            const trackRegions = regions.get(track.id) || [];
            const colors = getTrackColor(track, index);
            const isSelected = track.id === selectedTrackId;

            return (
              <div
                key={track.id}
                onClick={(e) => {
                  e.stopPropagation();
                  onTrackSelect(track.id);
                }}
                className="h-24 border-b cursor-pointer transition-all"
                style={{
                  background: isSelected 
                    ? `linear-gradient(135deg, ${colors[0]}40, ${colors[1]}40)`
                    : `linear-gradient(135deg, ${colors[0]}20, ${colors[1]}20)`,
                  borderColor: theme.colors.border,
                }}
              >
                <div className="h-full flex items-center px-4">
                  <div 
                    className="text-sm font-semibold mr-4"
                    style={{ color: theme.colors.text }}
                  >
                    {track.type === 'beat' ? '🎵 Beat' : '🎤 Vocals'}
                  </div>

                  {/* Regions */}
                  <div className="flex-1 relative h-16">
                    {trackRegions.map((region) => {
                      const audioBuffer = audioEngine.getAudioBuffer(region.id);
                      const regionWidth = window.innerWidth * (region.duration / timelineDuration);
                      
                      return (
                        <div
                          key={region.id}
                          className="absolute h-full rounded overflow-hidden"
                          style={{
                            left: `${(region.start_time / timelineDuration) * 100}%`,
                            width: `${(region.duration / timelineDuration) * 100}%`,
                            background: `linear-gradient(135deg, ${colors[0]}40, ${colors[1]}40)`,
                            boxShadow: '0 2px 8px rgba(0,0,0,0.3)',
                          }}
                        >
                          {/* Waveform */}
                          {audioBuffer ? (
                            <Waveform 
                              audioBuffer={audioBuffer}
                              width={Math.max(regionWidth, 100)}
                              height={64}
                              color={colors[0]}
                            />
                          ) : (
                            <div className="h-full flex items-center justify-center opacity-50">
                              <div className="text-xs" style={{ color: theme.colors.text }}>
                                {region.duration.toFixed(1)}s
                              </div>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Playhead */}
        <div
          className="absolute top-0 bottom-0 w-0.5 pointer-events-none"
          style={{
            left: `${(currentTime / timelineDuration) * 100}%`,
            background: theme.colors.playhead,
            boxShadow: `0 0 10px ${theme.colors.playhead}`,
          }}
        />
      </div>
    </div>
  );
};
