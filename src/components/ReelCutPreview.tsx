import { useEffect, useState } from 'react';
import { Pause, Play, RotateCcw, Subtitles, Volume2 } from 'lucide-react';
import type { PortfolioItem, TimelineBeat } from '../data/portfolioData';

interface ReelCutPreviewProps {
  item: PortfolioItem;
  compact?: boolean;
}

type CaptionStyle = 'bold' | 'clean' | 'off';

export function ReelCutPreview({ item, compact = false }: ReelCutPreviewProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [captionStyle, setCaptionStyle] = useState<CaptionStyle>('bold');
  const [showSafeZone, setShowSafeZone] = useState(false);

  const beats = item.beats;
  const total = item.totalSeconds;

  useEffect(() => {
    setIsPlaying(false);
    setCurrentTime(0);
  }, [item.id]);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = window.setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + 0.1;
        if (next >= total) {
          return 0;
        }
        return Number(next.toFixed(1));
      });
    }, 100);
    return () => window.clearInterval(interval);
  }, [isPlaying, total]);

  const activeBeat: TimelineBeat =
    beats.find((b) => currentTime >= b.startSec && currentTime < b.endSec) || beats[0];

  const progressPct = Math.min(100, (currentTime / total) * 100);

  const formatSec = (sec: number) => {
    const mins = Math.floor(sec / 60);
    const rem = Math.floor(sec % 60);
    return `${mins}:${rem.toString().padStart(2, '0')}`;
  };

  const cycleCaptionStyle = () => {
    setCaptionStyle((prev) => (prev === 'bold' ? 'clean' : prev === 'clean' ? 'off' : 'bold'));
  };

  return (
    <div
      className={`grid grid-cols-1 gap-6 ${
        compact ? 'items-center' : 'md:grid-cols-12 md:items-start md:gap-8'
      }`}
    >
      {/* Vertical 9:16 Reel Stage */}
      <div className={compact ? 'mx-auto w-full max-w-[300px]' : 'md:col-span-5'}>
        <div className="relative mx-auto aspect-[9/16] w-full max-w-[290px] overflow-hidden rounded-sm border border-white/15 bg-[#1f2227]">
          {/* Media background */}
          {item.image ? (
            <img
              src={item.image}
              alt={item.imageAlt}
              referrerPolicy="no-referrer"
              className={`h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                isPlaying && activeBeat.track === 'Proof'
                  ? 'scale-110'
                  : isPlaying && activeBeat.track === 'Hook'
                    ? 'scale-105'
                    : 'scale-100'
              }`}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center bg-[#262a30] p-6 text-center">
              <span className="font-mono text-xs text-[#a6afbc] tabular-nums">
                9:16 Timeline Blueprint
              </span>
              <span className="mt-2 font-display text-lg font-semibold text-[#eef0f3]">
                {activeBeat.track} Stage
              </span>
            </div>
          )}

          {/* Measured readability scrim */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/55"
          />

          {/* Top frame spec */}
          <div className="absolute inset-x-0 top-0 flex items-center justify-between px-3.5 py-3 text-[11px] font-mono text-[#eef0f3]/90 tabular-nums">
            <span>{item.platform}</span>
            <span>
              {formatSec(currentTime)} / {formatSec(total)}
            </span>
          </div>

          {/* Optional platform safe-zone overlay */}
          {showSafeZone && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 bottom-24 top-12 border border-dashed border-[#d9382c]/80"
            >
              <span className="absolute -top-4 left-0 font-mono text-[10px] text-[#ff938b]">
                Safe Caption Zone
              </span>
            </div>
          )}

          {/* Dynamic Caption Overlay */}
          {captionStyle !== 'off' && (
            <div className="pointer-events-none absolute inset-x-4 bottom-16 flex flex-col items-center text-center">
              <p
                className={
                  captionStyle === 'bold'
                    ? 'bg-black/75 px-3 py-1.5 font-display text-sm font-semibold leading-snug tracking-tight text-white'
                    : 'px-2 py-1 font-sans text-xs font-medium leading-relaxed text-[#eef0f3]'
                }
              >
                {activeBeat.caption}
              </p>
            </div>
          )}

          {/* Bottom live progress hairline inside frame */}
          <div className="absolute inset-x-0 bottom-0 p-3.5">
            <div className="flex items-center justify-between text-[10px] font-mono text-[#c4cbd4]">
              <span className="truncate pr-2">{activeBeat.track} Cut</span>
              <span className="truncate">{activeBeat.sfx}</span>
            </div>
            <div className="mt-2 h-1 w-full overflow-hidden bg-white/20">
              <div
                className="h-full bg-[#d9382c] transition-all duration-100 ease-linear"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Click-to-play overlay button */}
          <button
            type="button"
            onClick={() => setIsPlaying((prev) => !prev)}
            aria-label={isPlaying ? 'Pause cut preview' : 'Play cut preview'}
            className="absolute inset-0 flex items-center justify-center bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#d9382c]"
          >
            {!isPlaying && (
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-sm bg-[#d9382c]/95 text-white transition-transform hover:scale-105">
                <Play className="ml-0.5 h-5 w-5" fill="currentColor" strokeWidth={1.5} />
              </span>
            )}
          </button>
        </div>

        {/* Transport controls */}
        <div className="mx-auto mt-3 flex max-w-[290px] items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsPlaying((prev) => !prev)}
              className="inline-flex h-9 items-center gap-1.5 rounded-sm bg-[#d9382c] px-3 text-xs font-medium text-white transition-colors hover:bg-[#bf2e23] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              {isPlaying ? (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  Pause
                </>
              ) : (
                <>
                  <Play className="h-3.5 w-3.5" />
                  Play Cut
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => {
                setIsPlaying(false);
                setCurrentTime(0);
              }}
              aria-label="Restart cut preview"
              className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/12 text-[#c4cbd4] transition-colors hover:border-white/25 hover:text-[#eef0f3]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={cycleCaptionStyle}
              title="Toggle caption style"
              className="inline-flex h-9 items-center gap-1 rounded-sm border border-white/12 px-2.5 text-[11px] font-medium text-[#c4cbd4] transition-colors hover:border-white/25 hover:text-[#eef0f3]"
            >
              <Subtitles className="h-3.5 w-3.5" />
              <span className="capitalize">{captionStyle}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowSafeZone((prev) => !prev)}
              className={`inline-flex h-9 items-center rounded-sm border px-2.5 text-[11px] font-medium transition-colors ${
                showSafeZone
                  ? 'border-[#d9382c] bg-[#d9382c]/15 text-[#eef0f3]'
                  : 'border-white/12 text-[#c4cbd4] hover:border-white/25 hover:text-[#eef0f3]'
              }`}
            >
              Safe Zone
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Edit Timeline Breakdown */}
      {!compact && (
        <div className="md:col-span-7">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <p className="text-xs font-medium text-[#a6afbc]">Interactive Edit Timeline</p>
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#a6afbc] tabular-nums">
              <Volume2 className="h-3.5 w-3.5" />
              {item.tools}
            </span>
          </div>

          <p className="mt-3 text-xs leading-relaxed text-[#a6afbc]">
            Interactive pacing storyboard simulating clip cuts, captions, SFX cues, and
            transitions. Click any segment below to jump the playhead.
          </p>

          <div className="mt-5 space-y-2.5">
            {beats.map((beat) => {
              const isActive = beat.id === activeBeat.id;
              return (
                <button
                  key={beat.id}
                  type="button"
                  onClick={() => {
                    setCurrentTime(beat.startSec);
                    setIsPlaying(true);
                  }}
                  className={`block w-full rounded-sm border p-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d9382c] ${
                    isActive
                      ? 'border-[#d9382c] bg-[#393e45]'
                      : 'border-white/10 bg-[#2a2e33] hover:border-white/22'
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-medium text-[#eef0f3] tabular-nums">
                      {formatSec(beat.startSec)} – {formatSec(beat.endSec)} · {beat.track}
                    </span>
                    <span className="text-xs text-[#a6afbc]">{beat.transition}</span>
                  </div>

                  <p className="mt-1.5 text-sm font-medium text-[#eef0f3]">“{beat.caption}”</p>
                  <p className="mt-1 text-xs text-[#c4cbd4]">
                    {beat.shotLabel} · SFX: {beat.sfx}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
