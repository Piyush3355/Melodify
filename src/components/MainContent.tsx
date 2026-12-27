import React, { useMemo } from 'react';
import { Play, Pause, Heart, Search as SearchIcon, Clock, Music2 } from 'lucide-react';
import { useMusic, ExtendedPlaylist, Song, Playlist } from '../context/MusicContext';

/* ─────────────────────────────── helpers ─────────────────────────────── */
const fmt = (s: number) => {
  if (!s) return '0:00';
  return `${Math.floor(s / 60)}:${Math.floor(s % 60).toString().padStart(2, '0')}`;
};

/* ── Song Row ── */
const SongRow: React.FC<{ song: Song; index: number; playlist: ExtendedPlaylist | null }> = ({ song, index, playlist }) => {
  const { state, dispatch } = useMusic();
  const isActive = state.currentSong?.id === song.id;
  const isLiked = state.likedSongs.some(s => s.id === song.id);

  const play = () => {
    if (playlist) dispatch({ type: 'SET_CURRENT_PLAYLIST', payload: playlist });
    dispatch({ type: 'SET_CURRENT_SONG', payload: song });
  };
  const togglePause = () => dispatch({ type: 'TOGGLE_PLAY_PAUSE' });
  const toggleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch({ type: 'TOGGLE_LIKE_SONG', payload: song });
  };

  return (
    <div
      onClick={isActive ? togglePause : play}
      className={`song-row group flex items-center gap-4 px-4 py-2 rounded-lg cursor-pointer ${isActive ? 'active' : ''}`}
    >
      {/* Index / playing indicator */}
      <div className="w-8 flex items-center justify-center flex-shrink-0">
        {isActive && state.isPlaying ? (
          <div className="flex items-end gap-0.5 h-4">
            <div className="eq-bar" />
            <div className="eq-bar" />
            <div className="eq-bar" />
          </div>
        ) : (
          <span className={`text-sm group-hover:hidden ${isActive ? 'text-green-400' : 'text-zinc-500'}`}>
            {index + 1}
          </span>
        )}
        <button className="hidden group-hover:flex items-center justify-center" title={isActive && state.isPlaying ? 'Pause' : 'Play'}>
          {isActive && state.isPlaying
            ? <Pause size={16} fill="white" className="text-white" />
            : <Play size={16} fill="white" className="text-white ml-0.5" />
          }
        </button>
      </div>

      {/* Cover + title */}
      <img src={song.coverUrl} alt={song.title} className="w-10 h-10 rounded object-cover flex-shrink-0" />
      <div className="flex-1 min-w-0">
        <p className={`text-sm font-semibold truncate ${isActive ? 'text-green-400' : 'text-white'}`}>{song.title}</p>
        <p className="text-xs text-zinc-400 truncate">{song.artist}</p>
      </div>

      {/* Album */}
      <p className="hidden md:block text-sm text-zinc-400 truncate w-36">{song.album}</p>

      {/* Like */}
      <button
        onClick={toggleLike}
        className="opacity-0 group-hover:opacity-100 hover:scale-110 transition-all mx-2"
        title={isLiked ? 'Unlike' : 'Like'}
      >
        <Heart size={16} className={isLiked ? 'text-green-400 fill-green-400' : 'text-zinc-500 hover:text-white'} fill={isLiked ? 'currentColor' : 'none'} />
      </button>

      {/* Duration */}
      <span className="text-sm text-zinc-400 tabular-nums w-10 text-right flex-shrink-0">{fmt(song.duration)}</span>
    </div>
  );
};

/* ── Card ── */
const PlaylistCard: React.FC<{ playlist: ExtendedPlaylist; onClick: () => void }> = ({ playlist, onClick }) => {
  const { state, dispatch } = useMusic();
  const isCurrentPlaylist = state.currentPlaylist?.id === playlist.id;

  const playFirst = (e: React.MouseEvent) => {
    e.stopPropagation();
    dispatch({ type: 'SET_CURRENT_PLAYLIST', payload: playlist });
    if (playlist.songs.length > 0) dispatch({ type: 'SET_CURRENT_SONG', payload: playlist.songs[0] });
  };

  return (
    <div
      onClick={onClick}
      className="music-card bg-zinc-900 rounded-lg p-4 cursor-pointer"
    >
      <div className="relative mb-4">
        <img src={playlist.coverUrl} alt={playlist.name} className="w-full aspect-square object-cover rounded-md shadow-xl" />
        <button
          onClick={playFirst}
          className="play-btn-overlay absolute bottom-2 right-2 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-xl hover:bg-green-400 hover:scale-105 transition-all"
        >
          {isCurrentPlaylist && state.isPlaying
            ? <Pause size={20} fill="black" className="text-black" />
            : <Play size={20} fill="black" className="text-black ml-0.5" />
          }
        </button>
      </div>
      <p className="font-bold text-white truncate">{playlist.name}</p>
      <p className="text-xs text-zinc-400 mt-1">{playlist.songs.length} songs</p>
    </div>
  );
};

/* ── Song Mini Card ── */
const SongCard: React.FC<{ song: Song; playlist: ExtendedPlaylist | null }> = ({ song, playlist }) => {
  const { state, dispatch } = useMusic();
  const isActive = state.currentSong?.id === song.id;

  const play = () => {
    dispatch({ type: 'SET_CURRENT_PLAYLIST', payload: playlist });
    dispatch({ type: 'SET_CURRENT_SONG', payload: song });
  };

  return (
    <div
      onClick={isActive && state.isPlaying ? () => dispatch({ type: 'TOGGLE_PLAY_PAUSE' }) : play}
      className="music-card bg-zinc-900 rounded-lg p-4 cursor-pointer"
    >
      <div className="relative mb-4">
        <img src={song.coverUrl} alt={song.title} className="w-full aspect-square object-cover rounded-md shadow-xl" />
        <button className="play-btn-overlay absolute bottom-2 right-2 w-12 h-12 bg-green-500 rounded-full flex items-center justify-center shadow-xl hover:bg-green-400 hover:scale-105 transition-all">
          {isActive && state.isPlaying
            ? <Pause size={20} fill="black" className="text-black" />
            : <Play size={20} fill="black" className="text-black ml-0.5" />
          }
        </button>
      </div>
      <p className={`font-bold truncate ${isActive ? 'text-green-400' : 'text-white'}`}>{song.title}</p>
      <p className="text-xs text-zinc-400 mt-1">{song.artist}</p>
    </div>
  );
};

/* ── Section header ── */
const SectionHeader: React.FC<{ title: string }> = ({ title }) => (
  <div className="flex items-center justify-between mb-4">
    <h2 className="text-2xl font-bold text-white">{title}</h2>
  </div>
);

/* ── Song list table header ── */
const SongTableHeader: React.FC = () => (
  <div className="flex items-center gap-4 px-4 py-2 text-xs text-zinc-500 uppercase tracking-wider border-b border-zinc-800 mb-2">
    <div className="w-8 text-center">#</div>
    <div className="flex-1">Title</div>
    <div className="hidden md:block w-36">Album</div>
    <div className="w-6" />
    <Clock size={14} className="w-10 flex-shrink-0" />
  </div>
);

/* ════════════════════════════════════════════════════════════════════════
   VIEWS
════════════════════════════════════════════════════════════════════════ */

/* ── Home View ── */
const HomeView: React.FC = () => {
  const { state, dispatch } = useMusic();

  const setView = (playlistId: string) => {
    dispatch({ type: 'SET_VIEW', payload: 'playlist' });
    dispatch({ type: 'SET_ACTIVE_PLAYLIST', payload: playlistId });
  };

  return (
    <div className="melodify-home p-8 space-y-10">
      <section className="melodify-hero" aria-label="Melodify discovery">
        <div className="melodify-hero-copy">
          <span className="melodify-eyebrow"><span aria-hidden="true" /> MUSIC DISCOVERY</span>
          <h1>Find your <span>frequency.</span></h1>
          <p>Explore your playlists, discover your favorites and keep the rhythm going.</p>
          <a href="#melodify-playlists" className="melodify-hero-link">Explore playlists <span aria-hidden="true">↘</span></a>
        </div>
        <div className="melodify-hero-visual" aria-hidden="true">
          <div className="melodify-vinyl">
            <div className="melodify-vinyl-disc" />
            <div className="melodify-vinyl-label"><Music2 size={25} strokeWidth={1.8} /></div>
          </div>
          <div className="melodify-hero-orbit melodify-orbit-a" />
          <div className="melodify-hero-orbit melodify-orbit-b" />
          <div className="melodify-visual-caption">MELODIFY / SOUND IN MOTION</div>
        </div>
      </section>
      <section id="melodify-playlists" className="melodify-reveal">
        <SectionHeader title="Your Playlists" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {state.playlists.map(pl => (
            <PlaylistCard key={pl.id} playlist={pl} onClick={() => setView(pl.id)} />
          ))}
        </div>
      </section>

      <section className="melodify-reveal">
        <SectionHeader title="Recently Added" />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {state.allSongs.slice(0, 4).map(song => (
            <SongCard key={song.id} song={song} playlist={null} />
          ))}
        </div>
      </section>

      <section className="melodify-reveal">
        <SectionHeader title="All Songs" />
        <SongTableHeader />
        {state.allSongs.map((song, i) => (
          <SongRow key={song.id} song={song} index={i} playlist={state.playlists.find(p => p.id === '4') ?? null} />
        ))}
      </section>
    </div>
  );
};

/* ── Search View ── */
const SearchView: React.FC = () => {
  const { state, dispatch } = useMusic();
  const query = state.searchQuery.toLowerCase().trim();

  const results = useMemo(() => {
    if (!query) return [];
    return state.allSongs.filter(s =>
      s.title.toLowerCase().includes(query) ||
      s.artist.toLowerCase().includes(query) ||
      s.album.toLowerCase().includes(query) ||
      (s.genre?.toLowerCase().includes(query) ?? false)
    );
  }, [query, state.allSongs]);

  const genres = ['Electronic', 'Chill', 'Ambient', 'Focus'];

  return (
    <div className="p-8">
      {/* Search box */}
      <div className="relative mb-8 max-w-md">
        <SearchIcon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none" />
        <input
          type="text"
          placeholder="Songs, artists, albums..."
          value={state.searchQuery}
          onChange={e => dispatch({ type: 'SET_SEARCH', payload: e.target.value })}
          className="search-input w-full"
          autoFocus
        />
      </div>

      {query ? (
        results.length > 0 ? (
          <>
            <SectionHeader title={`Results for "${state.searchQuery}"`} />
            <SongTableHeader />
            {results.map((song, i) => (
              <SongRow
                key={song.id}
                song={song}
                index={i}
                playlist={state.playlists.find(p => p.id === '4') ?? null}
              />
            ))}
          </>
        ) : (
          <div className="text-center py-16">
            <Music2 size={48} className="mx-auto text-zinc-700 mb-4" />
            <p className="text-zinc-400">No results found for "{state.searchQuery}"</p>
          </div>
        )
      ) : (
        <>
          <SectionHeader title="Browse by Genre" />
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {genres.map((g, i) => {
              const colors = ['from-purple-600 to-blue-500', 'from-green-500 to-teal-400', 'from-orange-500 to-pink-500', 'from-cyan-500 to-blue-600'];
              return (
                <button
                  key={g}
                  onClick={() => dispatch({ type: 'SET_SEARCH', payload: g })}
                  className={`h-32 rounded-xl bg-gradient-to-br ${colors[i]} flex items-end p-4 hover:scale-105 transition-transform`}
                >
                  <span className="text-lg font-bold text-white">{g}</span>
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};

/* ── Library View ── */
const LibraryView: React.FC = () => {
  const { state, dispatch } = useMusic();

  const openPlaylist = (pl: Playlist) => {
    dispatch({ type: 'SET_VIEW', payload: 'playlist' });
    dispatch({ type: 'SET_ACTIVE_PLAYLIST', payload: pl.id });
  };

  return (
    <div className="p-8">
      <SectionHeader title="Your Library" />
      <div className="space-y-2 mt-4">
        {state.playlists.map(pl => (
          <div
            key={pl.id}
            onClick={() => openPlaylist(pl)}
            className="song-row flex items-center gap-4 p-3 rounded-lg cursor-pointer"
          >
            <img src={pl.coverUrl} alt={pl.name} className="w-14 h-14 rounded object-cover flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-white">{pl.name}</p>
              <p className="text-sm text-zinc-400">Playlist · {pl.songs.length} songs</p>
            </div>
            <button
              onClick={e => { e.stopPropagation(); dispatch({ type: 'SET_CURRENT_PLAYLIST', payload: pl }); if (pl.songs[0]) dispatch({ type: 'SET_CURRENT_SONG', payload: pl.songs[0] }); }}
              className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 hover:bg-green-400 hover:scale-105 transition-all"
            >
              <Play size={16} fill="black" className="ml-0.5" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

/* ── Liked Songs View ── */
const LikedView: React.FC = () => {
  const { state, dispatch } = useMusic();

  const likedPlaylist: ExtendedPlaylist = {
    id: 'liked',
    name: 'Liked Songs',
    songs: state.likedSongs,
    coverUrl: 'https://picsum.photos/seed/liked/300/300.jpg',
    color: '#4f46e5',
  };

  const playAll = () => {
    if (state.likedSongs.length === 0) return;
    dispatch({ type: 'SET_CURRENT_PLAYLIST', payload: likedPlaylist });
    dispatch({ type: 'SET_CURRENT_SONG', payload: state.likedSongs[0] });
  };

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-b from-indigo-700 to-zinc-900 p-8">
        <div className="flex items-end gap-6">
          <div className="w-48 h-48 rounded-lg bg-gradient-to-br from-indigo-400 to-blue-600 flex items-center justify-center shadow-2xl flex-shrink-0">
            <Heart size={64} fill="white" className="text-white" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase text-white/70 mb-2">Playlist</p>
            <h1 className="text-5xl font-black text-white mb-2">Liked Songs</h1>
            <p className="text-zinc-300 text-sm">{state.likedSongs.length} songs</p>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-6">
          <button
            onClick={playAll}
            disabled={state.likedSongs.length === 0}
            className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center hover:bg-green-400 hover:scale-105 transition-all disabled:opacity-40"
          >
            <Play size={24} fill="black" className="ml-1" />
          </button>
        </div>
      </div>

      <div className="p-8">
        {state.likedSongs.length === 0 ? (
          <div className="text-center py-16">
            <Heart size={48} className="mx-auto text-zinc-700 mb-4" />
            <p className="text-white font-semibold text-lg">Songs you like will appear here</p>
            <p className="text-zinc-400 text-sm mt-1">Save songs by tapping the heart icon</p>
          </div>
        ) : (
          <>
            <SongTableHeader />
            {state.likedSongs.map((song, i) => (
              <SongRow key={song.id} song={song} index={i} playlist={likedPlaylist} />
            ))}
          </>
        )}
      </div>
    </div>
  );
};

/* ── Playlist View ── */
const PlaylistView: React.FC = () => {
  const { state, dispatch } = useMusic();
  const playlist = state.playlists.find(p => p.id === state.activePlaylistId);

  if (!playlist) return <div className="p-8 text-zinc-400">Playlist not found</div>;

  const isCurrentlyPlaying = state.currentPlaylist?.id === playlist.id && state.isPlaying;

  const playAll = () => {
    dispatch({ type: 'SET_CURRENT_PLAYLIST', payload: playlist });
    if (playlist.songs.length > 0) dispatch({ type: 'SET_CURRENT_SONG', payload: playlist.songs[0] });
  };

  const togglePlayPause = () => {
    if (state.currentPlaylist?.id !== playlist.id) {
      playAll();
    } else {
      dispatch({ type: 'TOGGLE_PLAY_PAUSE' });
    }
  };

  return (
    <div>
      {/* Hero */}
      <div className="bg-gradient-to-b from-zinc-700 to-zinc-900 p-8">
        <div className="flex items-end gap-6">
          <img
            src={playlist.coverUrl}
            alt={playlist.name}
            className="w-48 h-48 rounded-lg object-cover shadow-2xl flex-shrink-0"
          />
          <div>
            <p className="text-xs font-bold uppercase text-white/70 mb-2">Playlist</p>
            <h1 className="text-4xl font-black text-white mb-4">{playlist.name}</h1>
            <p className="text-zinc-300 text-sm">{playlist.songs.length} songs</p>
          </div>
        </div>

        <div className="flex items-center gap-4 mt-6">
          <button
            onClick={togglePlayPause}
            disabled={playlist.songs.length === 0}
            className="w-14 h-14 bg-green-500 rounded-full flex items-center justify-center hover:bg-green-400 hover:scale-105 transition-all disabled:opacity-40"
          >
            {isCurrentlyPlaying
              ? <Pause size={24} fill="black" className="text-black" />
              : <Play size={24} fill="black" className="ml-1" />
            }
          </button>
          <button
            onClick={() => dispatch({ type: 'TOGGLE_SHUFFLE' })}
            className={`hover:scale-110 transition-transform ${state.isShuffled ? 'text-green-400' : 'text-zinc-400 hover:text-white'}`}
            title="Shuffle"
          >
            Shuffle
          </button>
        </div>
      </div>

      <div className="p-8">
        <SongTableHeader />
        {playlist.songs.map((song, i) => (
          <SongRow key={song.id} song={song} index={i} playlist={playlist} />
        ))}
      </div>
    </div>
  );
};

/* ════════════════════════════════════════════════════════════════════════
   MAIN CONTENT (router)
════════════════════════════════════════════════════════════════════════ */
const MainContent: React.FC = () => {
  const { state } = useMusic();

  const renderView = () => {
    switch (state.currentView) {
      case 'home': return <HomeView />;
      case 'search': return <SearchView />;
      case 'library': return <LibraryView />;
      case 'liked': return <LikedView />;
      case 'playlist': return <PlaylistView />;
      default: return <HomeView />;
    }
  };

  return (
    <div className="melodify-scroll flex-1 bg-zinc-950 overflow-y-auto">
      {renderView()}
    </div>
  );
};

export default MainContent;
