import React, { useEffect, useRef, useState } from 'react';
import { Pause, Play, SkipForward, Volume2, VolumeX } from 'lucide-react';
import { HOLIDAY_TRACKS, HolidayMusicPlayer, playClick } from '../utils/audio';
import { SparkleShape } from './CartoonShapes';

interface MusicBarProps {
  soundMuted: boolean;
}

export const MusicBar: React.FC<MusicBarProps> = ({ soundMuted }) => {
  const playerRef = useRef<HolidayMusicPlayer | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [trackIdx, setTrackIdx] = useState(0);
  const [volume, setVolume] = useState(0.5);

  useEffect(() => {
    playerRef.current = new HolidayMusicPlayer();
    return () => {
      playerRef.current?.stop();
    };
  }, []);

  useEffect(() => {
    playerRef.current?.setVolume(soundMuted ? 0 : volume);
  }, [volume, soundMuted]);

  const togglePlay = () => {
    playClick(soundMuted);
    if (!playerRef.current) return;
    if (isPlaying) {
      playerRef.current.stop();
      setIsPlaying(false);
    } else {
      playerRef.current.start(trackIdx, soundMuted ? 0 : volume);
      setIsPlaying(true);
    }
  };

  const nextTrack = () => {
    playClick(soundMuted);
    const next = (trackIdx + 1) % HOLIDAY_TRACKS.length;
    setTrackIdx(next);
    if (isPlaying && playerRef.current) {
      playerRef.current.start(next, soundMuted ? 0 : volume);
    }
  };

  const track = HOLIDAY_TRACKS[trackIdx];

  return (
    <div className="w-full rounded-2xl kp-card kp-gloss bg-[#37997b] text-[#fbfaff] px-4 py-2.5 flex flex-wrap items-center justify-between gap-3">
      <div className="flex items-center gap-3 min-w-0">
        <div className="w-9 h-9 rounded-xl bg-[#f9f653] flex items-center justify-center shrink-0 shadow-[0_4px_10px_rgba(42,36,82,0.16)]">
          <SparkleShape
            size={19}
            fill={isPlaying ? '#ba3237' : '#847ec4'}
            className={isPlaying ? 'kp-twinkle' : ''}
          />
        </div>
        <div className="min-w-0">
          <div className="text-[11px] font-mono leading-none text-[#f9f653] truncate">
            {isPlaying ? 'Now Playing' : 'Holiday Box'}
          </div>
          <div className="font-display font-semibold text-sm sm:text-[15px] leading-tight truncate mt-0.5">
            {track.title} <span className="font-body text-xs text-white/85">· {track.artist}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0 ml-auto">
        <button
          type="button"
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause music' : 'Play music'}
          className="kp-btn w-9 h-9 rounded-xl bg-[#f9f653] text-[#2a2452] flex items-center justify-center cursor-pointer"
        >
          {isPlaying ? <Pause size={16} strokeWidth={2.4} /> : <Play size={16} strokeWidth={2.4} />}
        </button>
        <button
          type="button"
          onClick={nextTrack}
          aria-label="Next track"
          className="kp-btn w-9 h-9 rounded-xl bg-[#deb9d8] text-[#2a2452] flex items-center justify-center cursor-pointer"
        >
          <SkipForward size={16} strokeWidth={2.4} />
        </button>
        <div className="hidden sm:flex items-center gap-1.5 pl-1">
          {soundMuted || volume === 0 ? (
            <VolumeX size={16} className="text-[#f9f653]" />
          ) : (
            <Volume2 size={16} className="text-[#f9f653]" />
          )}
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(e) => setVolume(Number(e.target.value))}
            aria-label="Music volume"
            className="w-20 accent-[#f9f653] cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};
