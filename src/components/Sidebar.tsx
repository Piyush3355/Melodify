import React from 'react';
import { Home, Search, Library, Heart, Music2 } from 'lucide-react';
import { useMusic } from '../context/MusicContext';
import type { ViewType } from '../context/MusicContext';

const navItems: { view: ViewType; icon: React.ReactNode; label: string }[] = [
  { view: 'home', icon: <Home size={22} />, label: 'Home' },
  { view: 'search', icon: <Search size={22} />, label: 'Search' },
  { view: 'library', icon: <Library size={22} />, label: 'Your Library' },
];

const Sidebar: React.FC = () => {
  const { state, dispatch } = useMusic();

  const setView = (view: ViewType, playlistId?: string) => {
    dispatch({ type: 'SET_VIEW', payload: view });
    if (playlistId) dispatch({ type: 'SET_ACTIVE_PLAYLIST', payload: playlistId });
  };

  return (
    <div className="melodify-sidebar w-60 bg-black flex flex-col flex-shrink-0 select-none">
      {/* Logo */}
      <div className="melodify-sidebar-logo px-6 pt-6 pb-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-green-500 rounded-full flex items-center justify-center">
            <Music2 size={16} className="text-white" />
          </div>
          <span className="melodify-sidebar-label text-lg font-bold tracking-tight">Melodify</span>
        </div>
      </div>

      {/* Nav */}
      <nav className="px-3 space-y-1">
        {navItems.map(item => (
          <button
            key={item.view}
            onClick={() => setView(item.view)}
            aria-label={item.label}
            title={item.label}
            className={`nav-item w-full flex items-center gap-4 px-3 py-2.5 rounded-lg text-sm font-semibold ${
              state.currentView === item.view ? 'active bg-zinc-800' : ''
            }`}
          >
            {item.icon}
            <span className="melodify-sidebar-label">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mx-3 mt-4 border-t border-zinc-800" />

      {/* Quick links */}
      <div className="px-3 mt-4 space-y-1">
        <button
          onClick={() => setView('liked')}
          aria-label="Liked Songs"
          title="Liked Songs"
          className={`nav-item w-full flex items-center gap-4 px-3 py-2.5 rounded-lg text-sm font-semibold ${
            state.currentView === 'liked' ? 'active bg-zinc-800' : ''
          }`}
        >
          <div className="w-6 h-6 rounded bg-emerald-800 flex items-center justify-center flex-shrink-0">
            <Heart size={12} fill="white" className="text-white" />
          </div>
          <span className="melodify-sidebar-label">Liked Songs</span>
          {state.likedSongs.length > 0 && (
            <span className="melodify-sidebar-label ml-auto text-xs text-zinc-400">{state.likedSongs.length}</span>
          )}
        </button>
      </div>

      <div className="mx-3 mt-4 border-t border-zinc-800" />

      {/* Playlists */}
      <div className="flex-1 overflow-y-auto px-3 py-4">
        <p className="melodify-sidebar-label px-3 text-xs font-bold text-zinc-500 uppercase tracking-widest mb-3">Playlists</p>
        {state.playlists.map(pl => (
          <button
            key={pl.id}
            onClick={() => setView('playlist', pl.id)}
            aria-label={pl.name}
            title={pl.name}
            className={`playlist-item w-full flex items-center gap-3 px-3 py-2 text-sm ${
              state.currentView === 'playlist' && state.activePlaylistId === pl.id
                ? 'active text-green-400'
                : 'text-zinc-400'
            }`}
          >
            <img src={pl.coverUrl} alt={pl.name} className="w-10 h-10 rounded object-cover flex-shrink-0" />
            <div className="melodify-sidebar-label text-left min-w-0">
              <p className="font-medium truncate text-white">{pl.name}</p>
              <p className="text-xs text-zinc-500">{pl.songs.length} songs</p>
            </div>
          </button>
        ))}
      </div>

      {/* User */}
      <div className="melodify-sidebar-user px-4 py-4 border-t border-zinc-800">
        <div className="flex items-center gap-3">
          <img
            src="https://picsum.photos/seed/user99/40/40"
            alt="User"
            className="w-8 h-8 rounded-full object-cover flex-shrink-0"
          />
          <div className="melodify-sidebar-label min-w-0">
            <p className="text-sm font-semibold truncate">You</p>
            <p className="text-xs text-zinc-500">Free plan</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
