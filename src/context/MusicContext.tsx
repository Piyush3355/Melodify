import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { allSongs, Song, Playlist } from '../data/songs';

// Re-export types for components
export type { Song, Playlist };

export interface ExtendedPlaylist extends Playlist {
  coverUrl: string;
  color: string;
}

export type ViewType = 'home' | 'search' | 'library' | 'liked' | 'playlist';

interface MusicState {
  currentSong: Song | null;
  isPlaying: boolean;
  volume: number;
  currentTime: number;
  duration: number;
  playlists: ExtendedPlaylist[];
  currentPlaylist: ExtendedPlaylist | null;
  queue: Song[];
  isShuffled: boolean;
  repeatMode: 'off' | 'one' | 'all';
  likedSongs: Song[];
  allSongs: Song[];
  currentView: ViewType;
  searchQuery: string;
  activePlaylistId: string | null;
}

type MusicAction =
  | { type: 'SET_CURRENT_SONG'; payload: Song }
  | { type: 'TOGGLE_PLAY_PAUSE' }
  | { type: 'SET_VOLUME'; payload: number }
  | { type: 'SET_CURRENT_TIME'; payload: number }
  | { type: 'SET_DURATION'; payload: number }
  | { type: 'NEXT_SONG' }
  | { type: 'PREVIOUS_SONG' }
  | { type: 'TOGGLE_SHUFFLE' }
  | { type: 'SET_REPEAT_MODE'; payload: 'off' | 'one' | 'all' }
  | { type: 'ADD_TO_QUEUE'; payload: Song }
  | { type: 'TOGGLE_LIKE_SONG'; payload: Song }
  | { type: 'SET_PLAYLISTS'; payload: ExtendedPlaylist[] }
  | { type: 'SET_CURRENT_PLAYLIST'; payload: ExtendedPlaylist | null }
  | { type: 'SET_ALL_SONGS'; payload: Song[] }
  | { type: 'SET_VIEW'; payload: ViewType }
  | { type: 'SET_SEARCH'; payload: string }
  | { type: 'SET_ACTIVE_PLAYLIST'; payload: string | null };

const initialState: MusicState = {
  currentSong: null,
  isPlaying: false,
  volume: 0.7,
  currentTime: 0,
  duration: 0,
  playlists: [],
  currentPlaylist: null,
  queue: [],
  isShuffled: false,
  repeatMode: 'off',
  likedSongs: [],
  allSongs: [],
  currentView: 'home',
  searchQuery: '',
  activePlaylistId: null,
};

function getNextSong(state: MusicState): Song | null {
  const playlist = state.currentPlaylist;
  if (!playlist || !state.currentSong) return null;
  const currentIndex = playlist.songs.findIndex(s => s.id === state.currentSong!.id);
  if (currentIndex === -1) return null;
  if (state.repeatMode === 'one') return state.currentSong;
  if (state.isShuffled) {
    const others = playlist.songs.filter(s => s.id !== state.currentSong!.id);
    if (others.length === 0) return state.currentSong;
    return others[Math.floor(Math.random() * others.length)];
  }
  const nextIndex = currentIndex + 1;
  if (nextIndex < playlist.songs.length) return playlist.songs[nextIndex];
  if (state.repeatMode === 'all') return playlist.songs[0];
  return null;
}

function getPreviousSong(state: MusicState): Song | null {
  const playlist = state.currentPlaylist;
  if (!playlist || !state.currentSong) return null;
  const currentIndex = playlist.songs.findIndex(s => s.id === state.currentSong!.id);
  if (currentIndex === -1) return null;
  if (state.currentTime > 3) return state.currentSong;
  const prevIndex = currentIndex - 1;
  if (prevIndex >= 0) return playlist.songs[prevIndex];
  if (state.repeatMode === 'all') return playlist.songs[playlist.songs.length - 1];
  return state.currentSong;
}

const musicReducer = (state: MusicState, action: MusicAction): MusicState => {
  switch (action.type) {
    case 'SET_CURRENT_SONG':
      return { ...state, currentSong: action.payload, isPlaying: true, currentTime: 0 };
    case 'TOGGLE_PLAY_PAUSE':
      return { ...state, isPlaying: !state.isPlaying };
    case 'SET_VOLUME':
      return { ...state, volume: action.payload };
    case 'SET_CURRENT_TIME':
      return { ...state, currentTime: action.payload };
    case 'SET_DURATION':
      return { ...state, duration: action.payload };
    case 'NEXT_SONG': {
      if (state.queue.length > 0) {
        const nextSong = state.queue[0];
        return { ...state, currentSong: nextSong, queue: state.queue.slice(1), isPlaying: true, currentTime: 0 };
      }
      const next = getNextSong(state);
      if (next) return { ...state, currentSong: next, isPlaying: true, currentTime: 0 };
      return { ...state, isPlaying: false, currentTime: 0 };
    }
    case 'PREVIOUS_SONG': {
      const prev = getPreviousSong(state);
      if (prev) {
        if (prev.id === state.currentSong?.id) return { ...state, currentTime: 0 };
        return { ...state, currentSong: prev, isPlaying: true, currentTime: 0 };
      }
      return { ...state, currentTime: 0 };
    }
    case 'TOGGLE_SHUFFLE':
      return { ...state, isShuffled: !state.isShuffled };
    case 'SET_REPEAT_MODE':
      return { ...state, repeatMode: action.payload };
    case 'ADD_TO_QUEUE':
      return { ...state, queue: [...state.queue, action.payload] };
    case 'TOGGLE_LIKE_SONG': {
      const isLiked = state.likedSongs.some(s => s.id === action.payload.id);
      return {
        ...state,
        likedSongs: isLiked
          ? state.likedSongs.filter(s => s.id !== action.payload.id)
          : [...state.likedSongs, action.payload],
      };
    }
    case 'SET_PLAYLISTS':
      return { ...state, playlists: action.payload };
    case 'SET_CURRENT_PLAYLIST':
      return { ...state, currentPlaylist: action.payload };
    case 'SET_ALL_SONGS':
      return { ...state, allSongs: action.payload };
    case 'SET_VIEW':
      return { ...state, currentView: action.payload };
    case 'SET_SEARCH':
      return { ...state, searchQuery: action.payload };
    case 'SET_ACTIVE_PLAYLIST':
      return { ...state, activePlaylistId: action.payload };
    default:
      return state;
  }
};

export type MusicContextType = {
  state: MusicState;
  dispatch: React.Dispatch<MusicAction>;
  audioRef: React.RefObject<HTMLAudioElement>;
};

const MusicContext = createContext<MusicContextType | null>(null);


export const MusicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(musicReducer, initialState);
  const audioRef = React.useRef<HTMLAudioElement>(new Audio());

  // Setup playlists once
  useEffect(() => {
    const playlists: ExtendedPlaylist[] = [
      {
        id: 'bollywood',
        name: 'Bollywood Hits',
        songs: allSongs.filter(song => song.category === 'bollywood'),
        coverUrl: 'https://picsum.photos/seed/bollywood/300/300.jpg',
        color: '#FF6B6B'
      },
      {
        id: 'hollywood',
        name: 'Hollywood Hits',
        songs: allSongs.filter(song => song.category === 'hollywood'),
        coverUrl: 'https://picsum.photos/seed/hollywood/300/300.jpg',
        color: '#4ECDC4'
      },
      {
        id: 'international',
        name: 'International Hits',
        songs: allSongs.filter(song => song.category === 'international'),
        coverUrl: 'https://picsum.photos/seed/international/300/300.jpg',
        color: '#45B7D1'
      },
      {
        id: 'all',
        name: 'All Songs',
        songs: allSongs,
        coverUrl: 'https://picsum.photos/seed/allsongs/300/300.jpg',
        color: '#9B59B6'
      }
    ];
    dispatch({ type: 'SET_ALL_SONGS', payload: allSongs });
    dispatch({ type: 'SET_PLAYLISTS', payload: playlists });
    dispatch({ type: 'SET_CURRENT_PLAYLIST', payload: playlists[0] });
  }, []);

  // Audio: handle song change
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    if (state.currentSong) {
      audio.src = state.currentSong.audioUrl;
      audio.volume = state.volume;
      audio.load();
      if (state.isPlaying) {
        audio.play().catch(() => {});
      }
    }
  }, [state.currentSong]);

  // Audio: handle play/pause toggle
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = state.volume;
    if (state.isPlaying) {
      audio.play().catch(() => {});
    } else {
      audio.pause();
    }
  }, [state.isPlaying, state.volume]);

  // Audio: wire up events
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const onTime = () => dispatch({ type: 'SET_CURRENT_TIME', payload: audio.currentTime });
    const onMeta = () => dispatch({ type: 'SET_DURATION', payload: audio.duration });
    const onEnd = () => dispatch({ type: 'NEXT_SONG' });
    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('loadedmetadata', onMeta);
    audio.addEventListener('ended', onEnd);
    return () => {
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('loadedmetadata', onMeta);
      audio.removeEventListener('ended', onEnd);
    };
  }, []);

  return (
    <MusicContext.Provider value={{ state, dispatch, audioRef }}>
      {children}
    </MusicContext.Provider>
  );
};

export const useMusic = () => {
  const ctx = useContext(MusicContext);
  if (!ctx) throw new Error('useMusic must be used within MusicProvider');
  return ctx;
};
