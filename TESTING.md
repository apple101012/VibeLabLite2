# VibeLab Studio - Testing Guide

## Manual Testing Checklist

### 1. Authentication
- [ ] Open http://localhost:3000
- [ ] Sign up with a new email/password
- [ ] Verify you're redirected to the studio
- [ ] Sign out
- [ ] Sign in with the same credentials
- [ ] Verify successful login

### 2. Admin Access
- [ ] Sign up with admin email: zaber101012@gmail.com
- [ ] Password: Supa@101012
- [ ] Press Ctrl+A to open admin panel
- [ ] Verify admin panel appears
- [ ] Close admin panel

### 3. Theme Switching
- [ ] In the right panel, locate the Theme dropdown
- [ ] Switch to each theme:
  - Vibe Pop (default)
  - Studio Pro
  - Neon Night
  - Soft Creator
  - Bright Air
- [ ] Verify colors change appropriately
- [ ] Refresh page and verify theme persists

### 4. Import Beat
- [ ] Click "Import" button in toolbar
- [ ] Select an MP3 or WAV file
- [ ] Verify beat appears in timeline as a track
- [ ] Verify waveform preview shows

### 5. Audio Playback
- [ ] Click "Play" button (or press Space)
- [ ] Verify audio plays
- [ ] Click "Pause" (or press Space again)
- [ ] Verify audio pauses
- [ ] Click "Stop" (or press S)
- [ ] Verify playhead returns to start

### 6. Recording
- [ ] Click on a vocal track to select it
- [ ] Click "Record" button (or press R)
- [ ] Grant microphone permissions when prompted
- [ ] Speak into microphone
- [ ] Click "Stop Recording" (or press R again)
- [ ] Verify new region appears on vocal track

### 7. Timeline Interaction
- [ ] Click anywhere on timeline to move playhead
- [ ] Verify playhead moves to clicked position
- [ ] Use arrow keys (← →) to move playhead
- [ ] Click on different tracks to select them
- [ ] Verify selected track is highlighted

### 8. Audio Effects
- [ ] Select a vocal track
- [ ] In right panel, enable Autotune
- [ ] Adjust the strength slider
- [ ] Enable Reverb
- [ ] Adjust the wet slider
- [ ] Enable EQ
- [ ] Adjust Low/Mid/High sliders
- [ ] Play audio and verify effects are applied

### 9. Lyrics Panel
- [ ] In right panel, locate the Lyrics textarea
- [ ] Type some lyrics
- [ ] Verify text appears
- [ ] Save project (Ctrl+S)
- [ ] Refresh page
- [ ] Verify lyrics are preserved

### 10. Project Save/Load
- [ ] Make changes to project (add tracks, effects, lyrics)
- [ ] Click "Save" button (or press Ctrl+S)
- [ ] Refresh the page
- [ ] Verify project loads with all changes intact

### 11. Export
- [ ] Click "Export" button in toolbar
- [ ] Verify .vibeproject file downloads
- [ ] Check file contains project.json

### 12. Keyboard Shortcuts
- [ ] Press Space → Play/Pause
- [ ] Press S → Stop
- [ ] Press R → Record
- [ ] Press Ctrl+S → Save
- [ ] Press ← → → Move playhead
- [ ] Press Ctrl+A (admin only) → Toggle admin panel

### 13. Admin Panel (Admin Only)
- [ ] Sign in as admin
- [ ] Press Ctrl+A
- [ ] Verify user list appears
- [ ] Click "Emulate" on a user
- [ ] Verify you can see that user's projects
- [ ] Click "Stop Emulation"
- [ ] Verify you return to admin view

## Automated Testing

Currently, VibeLab Studio uses manual testing. Future enhancements:
- Unit tests with Jest
- Component tests with React Testing Library
- E2E tests with Playwright

## Known Issues to Test For

1. **Audio Context**: 
   - First interaction may be needed to start audio context
   - Click anywhere if audio doesn't play immediately

2. **Microphone Permissions**:
   - Browser must grant microphone access
   - HTTPS required for production

3. **File Size Limits**:
   - Large audio files may take time to upload
   - Watch for Supabase storage limits

4. **Browser Compatibility**:
   - Chrome/Edge: Full support
   - Firefox: Full support
   - Safari: May have Web Audio API limitations

## Performance Testing

- [ ] Import multiple large audio files (>10MB each)
- [ ] Create 10+ regions on timeline
- [ ] Enable all effects simultaneously
- [ ] Play project and verify smooth playback
- [ ] Check memory usage in DevTools

## Security Testing

- [ ] Try to access another user's project
- [ ] Verify RLS policies prevent unauthorized access
- [ ] Test admin panel with non-admin user
- [ ] Verify admin panel doesn't appear

## Testing with Different Browsers

### Chrome/Edge
- [ ] All features work
- [ ] Audio playback smooth
- [ ] Recording works

### Firefox
- [ ] All features work
- [ ] Audio playback smooth
- [ ] Recording works

### Safari
- [ ] Test audio playback
- [ ] Test recording
- [ ] Note any Web Audio API issues

## Reporting Issues

When reporting bugs, include:
1. Browser and version
2. Steps to reproduce
3. Expected vs actual behavior
4. Console errors (F12 → Console)
5. Screenshots/screen recordings

## Development Testing

When developing new features:

1. Check TypeScript errors: `npm run build`
2. Test in dev mode: `npm run dev`
3. Test production build: `npm run build && npm run preview`
4. Check console for errors
5. Test on multiple browsers
6. Test responsive design (mobile/tablet)
