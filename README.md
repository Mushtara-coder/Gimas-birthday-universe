# GIMA'S BIRTHDAY UNIVERSE 🌟

A cinematic, immersive birthday web experience built for Gima's 19th birthday. A dark, elegant universe where every section is a destination — from celebration effects to playable games, a photo gallery, a music player, birthday wishes, and hidden secrets.

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## How to Deploy to GitHub Pages

1. Run `npm run build`
2. Push to GitHub
3. Go to Settings → Pages → Source: Deploy from branch → `dist/` folder
4. The site will be live at `https://yourusername.github.io/repo-name/`

---

## Adding Content

### Adding a New Birthday Wish

Open `data/wishes.json` and add a new entry:

```json
{
  "id": "friend-05",
  "name": "New Friend",
  "category": "friends",
  "role": "Friend",
  "message": "Write the birthday message here...",
  "accent": "silver",
  "icon": "⭐"
}
```

**That's it.** The app will automatically display the new person in Messages From Home.

**Fields:**
- `id` — unique identifier (lowercase, hyphenated)
- `name` — person's name
- `category` — `"family"` or `"friends"`
- `role` — their relationship (e.g., "Mother", "Friend")
- `message` — the full birthday message (supports line breaks)
- `accent` — color theme: `warm`, `purple`, `blue`, `green`, `gold`, `rose`, `silver`
- `icon` — optional emoji for display

### Adding Photos

Place image files (JPG, PNG, WebP) in `assets/photos/`.

Then add entries to `data/media.json`:

```json
{
  "id": "photo-30",
  "src": "/assets/photos/your-photo.jpg",
  "category": "moments"
}
```

### Adding Videos

Place video files (MP4, WebM) in `assets/videos/`.

Then add entries to `data/media.json`:

```json
{
  "id": "video-03",
  "src": "/assets/videos/your-video.mp4",
  "category": "moments"
}
```

### Adding Songs

Place audio files (MP3, OGG, WAV) in `assets/audio/`.

Then add entries to `data/music.json`:

```json
{
  "id": "track-04",
  "title": "Song Title",
  "artist": "Artist Name",
  "src": "/assets/audio/song-file.mp3",
  "duration": ""
}
```

### Adding Friends

Add a new entry to `data/wishes.json` with `"category": "friends"`. They'll automatically appear in the Friends Cluster section.

---

## Project Structure

```
├── index.html                    # Entry point
├── package.json
├── vite.config.js                # Vite configuration
├── tailwind.config.js            # Tailwind + Stitch design tokens
├── data/
│   ├── wishes.json               # Birthday messages
│   ├── music.json                # Song playlist
│   └── media.json                # Photo/video catalog
├── src/
│   ├── main.js                   # App entry + router
│   ├── styles/                   # CSS + animations
│   ├── utils/                    # State, router, motion, media
│   ├── components/               # Shared UI components
│   └── pages/                    # Each section of the universe
│       └── games/                # 6 playable mini-games
└── assets/
    ├── photos/                   # Gima's photographs
    ├── videos/                   # Video clips
    └── audio/                    # Music files
```

## Birthday Star System

Stars are awarded throughout the universe:

| Section | Stars | Condition |
|---------|-------|-----------|
| Birthday Core | 5 | First visit |
| Memory Orbit | 10 | First visit |
| Manhua Realm | 10 | First visit |
| Each Game | 5 | Game completion |
| Secret Planet | 30 | Discovery |

**Milestones:**
- 10 Stars → Special memory unlock
- 20 Stars → Hidden message reveal
- 30 Stars → Final surprise

Progress is saved in `localStorage` and persists between sessions.

## Secret Planet

Access the Secret Planet by:
- Clicking the mystery "???" node in the Universe Hub
- Pressing `Ctrl+Shift+S` on desktop

## Tech Stack

- **Vite** — Build tool
- **Tailwind CSS** — Styling (Stitch design system)
- **Vanilla JS** — No framework, ES modules
- **localStorage** — State persistence
- **Static** — No backend, deployable anywhere
