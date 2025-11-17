import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { ThemeName } from '../types';
import { AudioEffects } from '../types';
import { themes } from '../lib/themes';

interface RightPanelProps {
  lyrics: string;
  onLyricsChange: (lyrics: string) => void;
  onEffectsChange: (effects: AudioEffects) => void;
}

export const RightPanel: React.FC<RightPanelProps> = ({
  lyrics,
  onLyricsChange,
  onEffectsChange,
}) => {
  const { theme, themeName, setTheme } = useTheme();
  const [effects, setEffects] = useState<AudioEffects>({
    autotune: { enabled: false, strength: 0.5, key: 'C' },
    reverb: { enabled: false, wet: 0.3, decay: 2.5 },
    compression: { enabled: false, threshold: -30, ratio: 4 },
    eq: { enabled: false, low: 0, mid: 0, high: 0 },
    noiseReduction: { enabled: false, amount: 0.5 },
  });

  const handleEffectChange = (newEffects: AudioEffects) => {
    setEffects(newEffects);
    onEffectsChange(newEffects);
  };

  return (
    <div 
      className="w-80 border-l overflow-y-auto"
      style={{ 
        background: theme.colors.panel,
        borderColor: theme.colors.border,
      }}
    >
      {/* Theme Selector */}
      <div className="p-4 border-b" style={{ borderColor: theme.colors.border }}>
        <h3 className="text-sm font-semibold mb-3" style={{ color: theme.colors.text }}>
          Theme
        </h3>
        <select
          value={themeName}
          onChange={(e) => setTheme(e.target.value as ThemeName)}
          className="w-full px-3 py-2 rounded border"
          style={{
            background: theme.colors.background,
            borderColor: theme.colors.border,
            color: theme.colors.text,
          }}
        >
          {Object.entries(themes).map(([key, t]) => (
            <option key={key} value={key}>
              {t.displayName}
            </option>
          ))}
        </select>
      </div>

      {/* Audio Effects */}
      <div className="p-4 border-b" style={{ borderColor: theme.colors.border }}>
        <h3 className="text-sm font-semibold mb-3" style={{ color: theme.colors.text }}>
          Audio Effects
        </h3>

        {/* Autotune */}
        <div className="mb-4">
          <label className="flex items-center gap-2 mb-2">
            <input
              type="checkbox"
              checked={effects.autotune?.enabled || false}
              onChange={(e) => handleEffectChange({
                ...effects,
                autotune: { ...effects.autotune!, enabled: e.target.checked },
              })}
              className="rounded"
            />
            <span className="text-sm" style={{ color: theme.colors.text }}>Autotune</span>
          </label>
          {effects.autotune?.enabled && (
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={effects.autotune.strength}
              onChange={(e) => handleEffectChange({
                ...effects,
                autotune: { ...effects.autotune!, strength: parseFloat(e.target.value) },
              })}
              className="w-full"
            />
          )}
        </div>

        {/* Reverb */}
        <div className="mb-4">
          <label className="flex items-center gap-2 mb-2">
            <input
              type="checkbox"
              checked={effects.reverb?.enabled || false}
              onChange={(e) => handleEffectChange({
                ...effects,
                reverb: { ...effects.reverb!, enabled: e.target.checked },
              })}
              className="rounded"
            />
            <span className="text-sm" style={{ color: theme.colors.text }}>Reverb</span>
          </label>
          {effects.reverb?.enabled && (
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={effects.reverb.wet}
              onChange={(e) => handleEffectChange({
                ...effects,
                reverb: { ...effects.reverb!, wet: parseFloat(e.target.value) },
              })}
              className="w-full"
            />
          )}
        </div>

        {/* EQ */}
        <div className="mb-4">
          <label className="flex items-center gap-2 mb-2">
            <input
              type="checkbox"
              checked={effects.eq?.enabled || false}
              onChange={(e) => handleEffectChange({
                ...effects,
                eq: { ...effects.eq!, enabled: e.target.checked },
              })}
              className="rounded"
            />
            <span className="text-sm" style={{ color: theme.colors.text }}>EQ</span>
          </label>
          {effects.eq?.enabled && (
            <div className="space-y-2">
              <div>
                <label className="text-xs" style={{ color: theme.colors.textMuted }}>Low</label>
                <input
                  type="range"
                  min="-12"
                  max="12"
                  step="1"
                  value={effects.eq.low}
                  onChange={(e) => handleEffectChange({
                    ...effects,
                    eq: { ...effects.eq!, low: parseFloat(e.target.value) },
                  })}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs" style={{ color: theme.colors.textMuted }}>Mid</label>
                <input
                  type="range"
                  min="-12"
                  max="12"
                  step="1"
                  value={effects.eq.mid}
                  onChange={(e) => handleEffectChange({
                    ...effects,
                    eq: { ...effects.eq!, mid: parseFloat(e.target.value) },
                  })}
                  className="w-full"
                />
              </div>
              <div>
                <label className="text-xs" style={{ color: theme.colors.textMuted }}>High</label>
                <input
                  type="range"
                  min="-12"
                  max="12"
                  step="1"
                  value={effects.eq.high}
                  onChange={(e) => handleEffectChange({
                    ...effects,
                    eq: { ...effects.eq!, high: parseFloat(e.target.value) },
                  })}
                  className="w-full"
                />
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Lyrics */}
      <div className="p-4">
        <h3 className="text-sm font-semibold mb-3" style={{ color: theme.colors.text }}>
          Lyrics
        </h3>
        <textarea
          value={lyrics}
          onChange={(e) => onLyricsChange(e.target.value)}
          placeholder="Type your lyrics here..."
          className="w-full h-64 px-3 py-2 rounded border resize-none"
          style={{
            background: theme.colors.background,
            borderColor: theme.colors.border,
            color: theme.colors.text,
          }}
        />
      </div>
    </div>
  );
};
