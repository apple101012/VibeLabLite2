# VibeLab Studio

A modern, browser-based digital audio workstation (DAW) for fast vocal recording, multi-track audio editing, and creator-style workflows.

![VibeLab Studio](https://img.shields.io/badge/VibeLab-Studio-purple?style=for-the-badge)

## ✨ Features

### 🎵 Audio Production
- **Multi-track timeline editor** with visual waveforms
- **Real-time audio recording** via microphone
- **Professional audio playback** engine powered by Tone.js
- **Import beats** (MP3/WAV)
- **Export projects** as MP3, WAV, or .vibeproject bundles

### 🎨 Effects Chain
- **Autotune** - Pitch correction with adjustable strength
- **Reverb** - Spatial effects with wet/dry control
- **Compression** - Dynamic range control
- **3-Band EQ** - Low/Mid/High frequency adjustment
- **Noise Reduction** (coming soon)

### 🎭 Themes
Choose from 5 beautifully crafted themes:
1. **Vibe Pop** - TikTok-inspired violet/pink gradients
2. **Studio Pro** - Professional dark mode
3. **Neon Night** - Cyberpunk black + cyan/magenta
4. **Soft Creator** - Friendly pastel mode
5. **Bright Air** - Clean light mode

### 👤 User Features
- **Supabase Auth** - Email/password authentication
- **Cloud storage** - Projects saved to Supabase
- **Lyrics panel** - Write lyrics while creating
- **Keyboard shortcuts** - Pro-level workflow

### 🔧 Admin Features
- **Admin panel** (Ctrl+A)
- **User emulation** - Debug user issues
- **User management**

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- npm or yarn
- Supabase account

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/yourusername/vibelab-studio.git
cd vibelab-studio
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env` file in the root directory:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_ADMIN_EMAIL=admin@example.com
VITE_ADMIN_PASSWORD=your_admin_password
```

4. **Run the development server**
```bash
npm run dev
```

5. **Open your browser**
Navigate to `http://localhost:3000`

## ⌨️ Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| `Space` | Play/Pause |
| `S` | Stop |
| `R` | Record |
| `Ctrl+S` | Save project |
| `Ctrl+Z` | Undo |
| `Ctrl+Shift+Z` | Redo |
| `Ctrl+X` | Split region at playhead |
| `+` / `-` | Zoom in/out |
| `←` / `→` | Move playhead |
| `Ctrl+A` | Toggle admin panel (admin only) |

## 🏗️ Tech Stack

- **Frontend:** React 18 + TypeScript + Vite
- **Styling:** TailwindCSS
- **Audio:** Tone.js
- **Waveforms:** Wavesurfer.js (planned)
- **Backend:** Supabase (Auth, Database, Storage)
- **Export:** lamejs (MP3), JSZip (bundles)

## 📁 Project Structure

```
VibeLab2/
├── src/
│   ├── components/       # React components
│   ├── contexts/         # React contexts (Auth, Theme)
│   ├── hooks/           # Custom hooks
│   ├── lib/             # Audio engine, utilities
│   └── types/           # TypeScript interfaces
├── .env                 # Environment variables
├── package.json         # Dependencies
└── README.md           # This file
```

## 🗄️ Database Schema

### Projects
- id, user_id, name, lyrics, bpm, key, theme
- created_at, updated_at

### Tracks
- id, project_id, type (beat/vocal), file_path, position, effects
- created_at

### Regions
- id, track_id, file_path, start_time, duration
- trim_start, trim_end, fx_overrides
- created_at

### User Preferences
- id, user_id, theme
- created_at, updated_at

## 🔐 Admin Account

The default admin account can be configured via environment variables:

```env
VITE_ADMIN_EMAIL=zaber101012@gmail.com
VITE_ADMIN_PASSWORD=Supa@101012
```

Access the admin panel by pressing `Ctrl+A` after signing in with admin credentials.

## 📝 Usage

1. **Sign up/Sign in** - Create an account or log in
2. **Create a project** - Automatically created on first visit
3. **Import a beat** - Click "Import" and select an audio file
4. **Record vocals** - Click "Record" or press `R`
5. **Add effects** - Use the right panel to add effects
6. **Write lyrics** - Use the lyrics panel on the right
7. **Save** - Click "Save" or press `Ctrl+S`
8. **Export** - Export as MP3, WAV, or project bundle

## 🎨 Themes

Switch themes using the dropdown in the right panel. Your theme preference is saved to your account.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Tone.js for the audio engine
- Supabase for the backend
- TailwindCSS for styling
- React team for the framework

## 📧 Support

For support, email support@vibelabstudio.com or open an issue on GitHub.

---

Made with ❤️ by the VibeLab team
