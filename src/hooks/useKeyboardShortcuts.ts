import { useEffect } from 'react';
import { debug } from '../lib/supabase';

interface KeyboardShortcutsConfig {
  onPlay?: () => void;
  onStop?: () => void;
  onRecord?: () => void;
  onSave?: () => void;
  onUndo?: () => void;
  onRedo?: () => void;
  onZoomIn?: () => void;
  onZoomOut?: () => void;
  onMoveCursorLeft?: () => void;
  onMoveCursorRight?: () => void;
  onSplit?: () => void;
}

export const useKeyboardShortcuts = (config: KeyboardShortcutsConfig) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Don't trigger shortcuts when typing in inputs
      const target = e.target as HTMLElement;
      if (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA') {
        return;
      }

      const { key, ctrlKey, metaKey, shiftKey } = e;
      const cmdOrCtrl = ctrlKey || metaKey;

      // Space - Play/Pause
      if (key === ' ') {
        e.preventDefault();
        config.onPlay?.();
        debug.log('Keyboard', { shortcut: 'Space', action: 'play' });
        return;
      }

      // S - Stop
      if (key === 's' || key === 'S') {
        if (!cmdOrCtrl) {
          e.preventDefault();
          config.onStop?.();
          debug.log('Keyboard', { shortcut: 'S', action: 'stop' });
          return;
        }
      }

      // R - Record
      if (key === 'r' || key === 'R') {
        if (!cmdOrCtrl) {
          e.preventDefault();
          config.onRecord?.();
          debug.log('Keyboard', { shortcut: 'R', action: 'record' });
          return;
        }
      }

      // Ctrl/Cmd + S - Save
      if (cmdOrCtrl && key === 's') {
        e.preventDefault();
        config.onSave?.();
        debug.log('Keyboard', { shortcut: 'Ctrl+S', action: 'save' });
        return;
      }

      // Ctrl/Cmd + Z - Undo
      if (cmdOrCtrl && key === 'z' && !shiftKey) {
        e.preventDefault();
        config.onUndo?.();
        debug.log('Keyboard', { shortcut: 'Ctrl+Z', action: 'undo' });
        return;
      }

      // Ctrl/Cmd + Shift + Z - Redo
      if (cmdOrCtrl && shiftKey && key === 'z') {
        e.preventDefault();
        config.onRedo?.();
        debug.log('Keyboard', { shortcut: 'Ctrl+Shift+Z', action: 'redo' });
        return;
      }

      // Ctrl/Cmd + X - Split at playhead
      if (cmdOrCtrl && key === 'x') {
        e.preventDefault();
        config.onSplit?.();
        debug.log('Keyboard', { shortcut: 'Ctrl+X', action: 'split' });
        return;
      }

      // + - Zoom In
      if (key === '+' || key === '=') {
        e.preventDefault();
        config.onZoomIn?.();
        debug.log('Keyboard', { shortcut: '+', action: 'zoomIn' });
        return;
      }

      // - - Zoom Out
      if (key === '-' || key === '_') {
        e.preventDefault();
        config.onZoomOut?.();
        debug.log('Keyboard', { shortcut: '-', action: 'zoomOut' });
        return;
      }

      // Arrow Left - Move cursor left
      if (key === 'ArrowLeft') {
        e.preventDefault();
        config.onMoveCursorLeft?.();
        debug.log('Keyboard', { shortcut: 'ArrowLeft', action: 'moveCursorLeft' });
        return;
      }

      // Arrow Right - Move cursor right
      if (key === 'ArrowRight') {
        e.preventDefault();
        config.onMoveCursorRight?.();
        debug.log('Keyboard', { shortcut: 'ArrowRight', action: 'moveCursorRight' });
        return;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [config]);
};
