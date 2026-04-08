# Music Streaming App - Spotify Clone

A modern, feature-rich music streaming application built with React, TypeScript, and Tailwind CSS. Experience your favorite Bollywood, Hollywood, and International songs with a Spotify-like interface.

## Features

- **1000+ Songs**: Extensive music library with Bollywood, Hollywood, and International tracks
- **Modern UI**: Spotify-inspired dark theme interface
- **Music Player**: Full-featured player with controls, volume, progress bar
- **Smart Categorization**: Songs organized by genre and category
- **Search Functionality**: Find your favorite songs quickly
- **Playlist Management**: Create and manage custom playlists
- **Responsive Design**: Works seamlessly on desktop and mobile
- **Real-time Audio**: High-quality audio streaming

## Tech Stack

- **Frontend**: React 18 + TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React Context + useReducer

## Quick Start

### Prerequisites
- Node.js 16+ 
- npm or yarn

### Installation

1. Clone the repository
```bash
git clone <your-repo-url>
cd music-streaming-app
```

2. Install dependencies
```bash
npm install
```

3. Start development server
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3001`

## Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
npm run lint     # Run ESLint
```

## Project Structure

```
src/
  components/          # React components
    Player.tsx         # Music player controls
    MainContent.tsx    # Main content area
    Sidebar.tsx        # Navigation sidebar
    SongManager.tsx    # Song management interface
  context/            # State management
    MusicContext.tsx   # Global music state
  data/              # Song database
    songs.ts          # Song definitions
    realSongs.ts      # Real song collection
    songGenerator.ts  # Auto-generated songs
    audioMapping.ts   # Audio URL mapping
    csvImporter.ts    # CSV import functionality
```

## Adding Your Own Songs

### Method 1: Add MP3 Files

1. Create a folder: `public/music/`
2. Add your MP3 files
3. Update the `audioUrl` in song data:

```typescript
{
  id: 'custom001',
  title: 'Your Song',
  artist: 'Artist Name',
  audioUrl: '/music/your-song.mp3', // Your file
  // ... other properties
}
```

### Method 2: Use CSV Import

1. Download the CSV template from the app
2. Fill with your song data
3. Upload through the Song Manager interface

## Branch Strategy

- **main**: Production-ready code
- **dev**: Development and feature branches

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

## License

This project is licensed under the MIT License.

## Acknowledgments

- Spotify for UI inspiration
- SoundHelix for sample audio files
- Lucide for beautiful icons

---

**Made with React, TypeScript, and lots of music!**
