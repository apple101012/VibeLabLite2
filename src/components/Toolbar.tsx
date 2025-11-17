import React, { useRef } from 'react';
import { useTheme } from '../contexts/ThemeContext';

interface ToolbarProps {
  isPlaying: boolean;
  isRecording: boolean;
  onPlay: () => void;
  onStop: () => void;
  onRecord: () => void;
  onImport: (file: File) => void;
  onSave: () => void;
  onExport?: () => void;
  onAddTrack?: () => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({
  isPlaying,
  isRecording,
  onPlay,
  onStop,
  onRecord,
  onImport,
  onSave,
  onExport,
  onAddTrack,
}) => {
  const { theme } = useTheme();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleImportClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      onImport(file);
    }
  };

  return (
    <div 
      className="h-16 flex items-center px-4 gap-3 border-b"
      style={{ 
        background: theme.colors.panel,
        borderColor: theme.colors.border,
      }}
    >
      <button
        onClick={onPlay}
        className="px-4 py-2 rounded font-semibold transition-opacity hover:opacity-80"
        style={{
          background: isPlaying ? theme.colors.accent : theme.colors.button,
          color: theme.colors.text,
        }}
      >
        {isPlaying ? 'Pause' : 'Play'}
      </button>

      <button
        onClick={onStop}
        className="px-4 py-2 rounded font-semibold transition-opacity hover:opacity-80"
        style={{
          background: theme.colors.button,
          color: theme.colors.text,
        }}
      >
        Stop
      </button>

      <button
        onClick={onRecord}
        className="px-4 py-2 rounded font-semibold transition-opacity hover:opacity-80"
        style={{
          background: isRecording ? '#EF4444' : theme.colors.button,
          color: theme.colors.text,
        }}
      >
        {isRecording ? 'Stop Recording' : 'Record'}
      </button>

      <div className="h-8 w-px" style={{ background: theme.colors.border }} />

      <button
        onClick={handleImportClick}
        className="px-4 py-2 rounded font-semibold transition-opacity hover:opacity-80"
        style={{
          background: theme.colors.button,
          color: theme.colors.text,
        }}
      >
        Import
      </button>

      {onAddTrack && (
        <button
          onClick={onAddTrack}
          className="px-4 py-2 rounded font-semibold transition-opacity hover:opacity-80"
          style={{
            background: theme.colors.accent,
            color: theme.colors.text,
          }}
        >
          + Add Track
        </button>
      )}

      <input
        ref={fileInputRef}
        type="file"
        accept="audio/*"
        onChange={handleFileChange}
        className="hidden"
      />

      <button
        onClick={onSave}
        className="px-4 py-2 rounded font-semibold transition-opacity hover:opacity-80"
        style={{
          background: theme.colors.button,
          color: theme.colors.text,
        }}
      >
        Save
      </button>

      {onExport && (
        <button
          onClick={onExport}
          className="px-4 py-2 rounded font-semibold transition-opacity hover:opacity-80"
          style={{
            background: theme.colors.accent,
            color: theme.colors.text,
          }}
        >
          Export
        </button>
      )}

      <div className="flex-1" />

      <div className="text-sm font-mono" style={{ color: theme.colors.textMuted }}>
        VibeLab Studio
      </div>
    </div>
  );
};
