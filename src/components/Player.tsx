import React, { useCallback } from 'react';
import { useMusic } from '../context/MusicContext';
import { Play, Pause, SkipBack, SkipForward, Volume2, VolumeX, Repeat, Repeat1, Shuffle, Heart } from 'lucide-react';

const formatTime = (s: number) => {
  if (!s || isNaN(s)) return '0:00';
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${m}:${sec.toString().padStart(2, '0')}`;
};

const Player: React.FC = () => {
  const { state, dispatch, audioRef } = useMusic();

  const progress = state.duration > 0 ? (state.currentTime / state.duration) * 100 : 0;
  const volPct = state.volume * 100;

  const handleSeek = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const time = parseFloat(e.target.value);
    if (audioRef.current) audioRef.current.currentTime = time;
    dispatch({ type: 'SET_CURRENT_TIME', payload: time });
  }, [audioRef, dispatch]);

  const handleVolume = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch({ type: 'SET_VOLUME', payload: parseFloat(e.target.value) });
  }, [dispatch]);

  const handleRepeat = () => {
    const modes: ('off' | 'one' | 'all')[] = ['off', 'one', 'all'];
    const next = modes[(modes.indexOf(state.repeatMode) + 1) % modes.length];
    dispatch({ type: 'SET_REPEAT_MODE', payload: next });
  };

  const isLiked = state.currentSong
    ? state.likedSongs.some(s => s.id === state.currentSong!.id)
    : false;

  const repeatIcon = state.repeatMode === 'one'
    ? <Repeat1 size={16} className="text-green-400" />
    : <Repeat size={16} className={state.repeatMode === 'all' ? 'text-green-400' : 'text-zinc-400'} />;

  return (
    <div className="melodify-player h-[88px] bg-zinc-900 border-t border-zinc-800 px-4 flex items-center flex-shrink-0">
      {/* Left — current song info */}
      <div className="melodify-player-track flex items-center gap-3 w-[30%] min-w-0">
        {state.currentSong ? (
          <>
            <img
              src={state.currentSong.coverUrl}
              alt={state.currentSong.title}
              className="w-14 h-14 rounded-md object-cover flex-shrink-0 shadow-lg"
            />
            <div className="min-w-0">
              <p className="text-sm font-semibold text-white truncate">{state.currentSong.title}</p>
              <p className="text-xs text-zinc-400 truncate">{state.currentSong.artist}</p>
            </div>
            <button
              onClick={() => state.currentSong && dispatch({ type: 'TOGGLE_LIKE_SONG', payload: state.currentSong })}
              className="ml-2 flex-shrink-0 hover:scale-110 transition-transform"
              title={isLiked ? 'Unlike' : 'Like'}
            >
              <Heart
                size={18}
                className={isLiked ? 'text-green-400 fill-green-400' : 'text-zinc-500 hover:text-white'}
                fill={isLiked ? 'currentColor' : 'none'}
              />
            </button>
          </>
        ) : (
          <p className="text-xs text-zinc-600 italic">No song selected</p>
        )}
      </div>

      {/* Center — controls + progress */}
      <div className="melodify-player-controls flex flex-col items-center gap-2 flex-1">
        <div className="melodify-player-buttons flex items-center gap-5">
          {/* Shuffle */}
          <button
            onClick={() => dispatch({ type: 'TOGGLE_SHUFFLE' })}
            title="Shuffle"
            className="hover:scale-110 transition-transform"
          >
            <Shuffle size={16} className={state.isShuffled ? 'text-green-400' : 'text-zinc-400 hover:text-white'} />
          </button>

          {/* Previous */}
          <button
            onClick={() => dispatch({ type: 'PREVIOUS_SONG' })}
            title="Previous"
            className="text-zinc-400 hover:text-white hover:scale-110 transition-transform"
          >
            <SkipBack size={20} />
          </button>

          {/* Play/Pause */}
          <button
            onClick={() => dispatch({ type: 'TOGGLE_PLAY_PAUSE' })}
            disabled={!state.currentSong}
            className="w-9 h-9 bg-white rounded-full flex items-center justify-center hover:scale-105 transition-transform disabled:opacity-40"
            title={state.isPlaying ? 'Pause' : 'Play'}
          >
            {state.isPlaying
              ? <Pause size={18} fill="black" className="text-black" />
              : <Play size={18} fill="black" className="text-black ml-0.5" />
            }
          </button>

          {/* Next */}
          <button
            onClick={() => dispatch({ type: 'NEXT_SONG' })}
            title="Next"
            className="text-zinc-400 hover:text-white hover:scale-110 transition-transform"
          >
            <SkipForward size={20} />
          </button>

          {/* Repeat */}
          <button onClick={handleRepeat} title="Repeat" className="hover:scale-110 transition-transform">
            {repeatIcon}
          </button>
        </div>

        {/* Progress bar */}
        <div className="flex items-center gap-2 w-full max-w-lg">
          <span className="text-xs text-zinc-400 w-9 text-right tabular-nums">{formatTime(state.currentTime)}</span>
          <input
            type="range"
            min="0"
            max={state.duration || 0}
            step="0.5"
            value={state.currentTime}
            onChange={handleSeek}
            className="flex-1 progress-bar h-1 rounded-full cursor-pointer"
            aria-label="Playback position"
            style={{ '--progress': `${progress}%` } as React.CSSProperties}
          />
          <span className="text-xs text-zinc-400 w-9 tabular-nums">{formatTime(state.duration)}</span>
        </div>
      </div>

      {/* Right — volume */}
      <div className="melodify-player-volume flex items-center gap-2 w-[30%] justify-end">
        <button
          onClick={() => dispatch({ type: 'SET_VOLUME', payload: state.volume > 0 ? 0 : 0.7 })}
          className="text-zinc-400 hover:text-white transition-colors"
          title="Mute"
        >
          {state.volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={state.volume}
          onChange={handleVolume}
          className="w-24 volume-bar h-1 rounded-full cursor-pointer"
          aria-label="Volume"
          style={{ '--vol': `${volPct}%` } as React.CSSProperties}
        />
      </div>
    </div>
  );
};

export default Player;
