import { useEffect, useRef } from 'react';
import {
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { Track } from '../data/artistData';
import { audioEngine, formatTime } from '../lib/audioEngine';
import { ReleaseCover } from './ReleaseCover';

interface AudioPlayerProps {
  track: Track;
  isPlaying: boolean;
  currentTime: number;
  volume: number;
  isMuted: boolean;
  onTogglePlay: () => void;
  onPrev: () => void;
  onNext: () => void;
  onSeek: (timeSec: number) => void;
  onVolumeChange: (val: number) => void;
  onToggleMute: () => void;
}

const BAR_COUNT = 26;

export function AudioPlayer({
  track,
  isPlaying,
  currentTime,
  volume,
  isMuted,
  onTogglePlay,
  onPrev,
  onNext,
  onSeek,
  onVolumeChange,
  onToggleMute,
}: AudioPlayerProps) {
  const barRefs = useRef<(HTMLSpanElement | null)[]>([]);

  // Animate waveform bars directly from Web Audio AnalyserNode using compositor scaleY
  useEffect(() => {
    let rafId = 0;

    const renderFrame = (timestamp: number) => {
      const levels = audioEngine.getFrequencyLevels(BAR_COUNT);
      barRefs.current.forEach((el, idx) => {
        if (!el) return;
        let value = levels[idx] ?? 0.1;
        if (isPlaying) {
          // Add gentle harmonic motion so quiet pad chords still look alive
          const wave = Math.sin(timestamp / 220 + idx * 0.45) * 0.12 + 0.16;
          value = Math.min(1, Math.max(value, wave));
        } else {
          value = 0.14 + Math.sin(idx * 0.5) * 0.06;
        }
        el.style.transform = `scaleY(${value.toFixed(3)})`;
      });

      if (isPlaying) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame(performance.now());
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [isPlaying, track.id]);

  const progressPct = track.durationSec > 0 ? Math.min(100, (currentTime / track.durationSec) * 100) : 0;
  const effectiveVolume = isMuted ? 0 : volume;

  return (
    <aside
      aria-label="Audio Player"
      className="fixed inset-x-0 bottom-0 z-40 border-t border-white/10 bg-[#0b0b0f]/95 backdrop-blur-md"
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:h-[72px] sm:gap-6 sm:px-6 lg:px-8">
        {/* Track Info */}
        <div className="flex min-w-0 flex-1 items-center gap-3 sm:max-w-[260px]">
          <div className="h-10 w-10 shrink-0 overflow-hidden rounded-md border border-white/10 bg-[#141419] sm:h-11 sm:w-11">
            <ReleaseCover
              src={track.coverSrc}
              variant={track.coverVariant}
              alt={track.releaseTitle}
              title={track.title}
            />
          </div>
          <div className="min-w-0">
            <p className="truncate font-display text-sm font-semibold text-[#f4f3ef]">
              {track.title}
            </p>
            <p className="truncate text-xs text-[#9ca3af]">
              {track.releaseTitle} · {track.releaseYear}
            </p>
          </div>
        </div>

        {/* Transport & Scrubber */}
        <div className="flex items-center gap-2 sm:flex-1 sm:flex-col sm:justify-center sm:gap-1.5">
          <div className="flex items-center gap-1.5 sm:gap-3">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous track"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#b4b4bc] transition-colors hover:bg-white/10 hover:text-[#f4f3ef] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a044]"
            >
              <SkipBack className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onTogglePlay}
              aria-label={isPlaying ? 'Pause track' : 'Play track'}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#e5a044] text-[#08080a] transition-all duration-150 hover:scale-105 hover:bg-[#f1b868] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f3ef]"
            >
              {isPlaying ? (
                <Pause className="h-4 w-4 fill-current" />
              ) : (
                <Play className="h-4 w-4 translate-x-[1px] fill-current" />
              )}
            </button>

            <button
              type="button"
              onClick={onNext}
              aria-label="Next track"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#b4b4bc] transition-colors hover:bg-white/10 hover:text-[#f4f3ef] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a044]"
            >
              <SkipForward className="h-4 w-4" />
            </button>
          </div>

          {/* Progress Scrubber (desktop/tablet) */}
          <div className="hidden w-full max-w-md items-center gap-2.5 sm:flex">
            <span className="w-9 text-right font-mono text-[11px] tabular-nums text-[#8f8f99]">
              {formatTime(currentTime)}
            </span>
            <input
              type="range"
              aria-label="Track progress"
              min={0}
              max={track.durationSec}
              step={1}
              value={Math.min(track.durationSec, Math.floor(currentTime))}
              onChange={(e) => onSeek(Number(e.target.value))}
              className="studio-range h-4 w-full"
              style={{
                background: `linear-gradient(to right, #e5a044 0%, #e5a044 ${progressPct}%, rgba(255,255,255,0.16) ${progressPct}%, rgba(255,255,255,0.16) 100%)`,
                backgroundSize: '100% 3px',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
              }}
            />
            <span className="w-9 font-mono text-[11px] tabular-nums text-[#8f8f99]">
              {formatTime(track.durationSec)}
            </span>
          </div>
        </div>

        {/* Animated Waveform & Volume */}
        <div className="hidden items-center gap-5 md:flex">
          <div
            aria-hidden="true"
            className="flex h-7 w-28 items-center justify-between gap-[2px]"
          >
            {Array.from({ length: BAR_COUNT }).map((_, i) => (
              <span
                key={i}
                ref={(el) => {
                  barRefs.current[i] = el;
                }}
                className={`block h-full w-[2.5px] origin-center rounded-full transition-colors duration-200 ${
                  isPlaying ? 'bg-[#e5a044]' : 'bg-white/25'
                }`}
                style={{ transform: 'scaleY(0.16)' }}
              />
            ))}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleMute}
              aria-label={isMuted || volume === 0 ? 'Unmute audio' : 'Mute audio'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md text-[#b4b4bc] transition-colors hover:bg-white/10 hover:text-[#f4f3ef] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a044]"
            >
              {isMuted || volume === 0 ? (
                <VolumeX className="h-4 w-4 text-[#8f8f99]" />
              ) : (
                <Volume2 className="h-4 w-4" />
              )}
            </button>
            <input
              type="range"
              aria-label="Volume"
              min={0}
              max={1}
              step={0.01}
              value={effectiveVolume}
              onChange={(e) => onVolumeChange(Number(e.target.value))}
              className="studio-range h-4 w-20"
              style={{
                background: `linear-gradient(to right, #f4f3ef 0%, #f4f3ef ${effectiveVolume * 100}%, rgba(255,255,255,0.16) ${effectiveVolume * 100}%, rgba(255,255,255,0.16) 100%)`,
                backgroundSize: '100% 3px',
                backgroundRepeat: 'no-repeat',
                backgroundPosition: 'center',
              }}
            />
          </div>
        </div>
      </div>

      {/* Slim top-edge progress bar on mobile */}
      <div className="h-[2px] w-full bg-white/10 sm:hidden">
        <div
          className="h-full bg-[#e5a044] transition-[width] duration-150"
          style={{ width: `${progressPct}%` }}
        />
      </div>
    </aside>
  );
}
