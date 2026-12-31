import { ArrowUpRight, Disc3, Pause, Play } from 'lucide-react';
import { ARTIST, STREAMING_PLATFORMS, Track } from '../data/artistData';
import { ReleaseCover } from './ReleaseCover';

interface HeroProps {
  featuredTrack: Track;
  isCurrentTrack: boolean;
  isPlaying: boolean;
  onPlayFeatured: () => void;
}

export function Hero({
  featuredTrack,
  isCurrentTrack,
  isPlaying,
  onPlayFeatured,
}: HeroProps) {
  const activePlaying = isCurrentTrack && isPlaying;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 pt-28 pb-16 lg:pt-32 lg:pb-20"
    >
      {/* Subtle tungsten studio ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[520px] w-[520px] rounded-full bg-[#e5a044]/[0.11] blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-[-12%] h-[360px] w-[360px] rounded-full bg-[#3f4b5e]/[0.14] blur-[110px]"
      />

      <div className="relative mx-auto max-w-6xl px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Typographic Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#a1a1aa]">
                <span>{ARTIST.tagline}</span>
                <span className="mx-2 text-[#52525b]" aria-hidden="true">·</span>
                <span>{ARTIST.location}</span>
              </p>

              <h1 className="mt-5 font-display text-[clamp(2.8rem,6vw,4.75rem)] font-bold leading-[1.02] tracking-tight text-[#f4f3ef]">
                {ARTIST.name}
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#b4b4bc] sm:text-lg">
                Late-night songs tracked to quarter-inch magnetic tape. Listen to the new single,{' '}
                <span className="font-medium text-[#f4f3ef]">Salt &amp; Tungsten</span>, recorded
                live at dusk in our Portland boathouse studio.
              </p>

              {/* CTAs */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onPlayFeatured}
                  className="inline-flex min-h-[46px] items-center justify-center gap-2.5 rounded-md bg-[#e5a044] px-6 py-3 text-sm font-semibold text-[#08080a] whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#f1b868] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f3ef] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08080a]"
                >
                  {activePlaying ? (
                    <>
                      <Pause className="h-4 w-4 fill-current" />
                      <span>Pause Single</span>
                    </>
                  ) : (
                    <>
                      <Play className="h-4 w-4 fill-current" />
                      <span>Listen Now</span>
                    </>
                  )}
                </button>

                <a
                  href="#epk"
                  className="inline-flex min-h-[46px] items-center justify-center rounded-md border border-white/15 bg-white/[0.03] px-6 py-3 text-sm font-medium text-[#f4f3ef] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-white/30 hover:bg-white/[0.07] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a044]"
                >
                  Booking / EPK
                </a>
              </div>
            </div>

            {/* Streaming Platform Links */}
            <div className="mt-12 border-t border-white/10 pt-6">
              <p className="text-xs text-[#8f8f99]">Stream &amp; follow on</p>
              <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-2">
                {STREAMING_PLATFORMS.map((platform) => (
                  <a
                    key={platform.id}
                    href={platform.url}
                    target="_blank"
                    rel="noreferrer"
                    className="group inline-flex min-h-[36px] items-center gap-1 text-sm font-medium text-[#d4d4d8] whitespace-nowrap shrink-0 transition-colors hover:text-[#e5a044] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a044]"
                  >
                    <span>{platform.name}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#71717a] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e5a044]" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right Featured Single Artwork */}
          <div className="lg:col-span-5">
            <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-xl border border-white/10 bg-[#101015] p-3.5 shadow-2xl shadow-black/60">
              <div className="relative aspect-square w-full overflow-hidden rounded-lg bg-[#0a0a0d]">
                <ReleaseCover
                  src={featuredTrack.coverSrc}
                  alt="Salt & Tungsten single cover artwork"
                  title={featuredTrack.title}
                  className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                />
                {/* Scrim & tactile play trigger */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />

                <button
                  type="button"
                  onClick={onPlayFeatured}
                  aria-label={activePlaying ? 'Pause Salt & Tungsten' : 'Play Salt & Tungsten'}
                  className="absolute bottom-4 right-4 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#e5a044] text-[#08080a] shadow-lg shadow-black/50 transition-transform duration-150 hover:scale-105 hover:bg-[#f1b868] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f3ef]"
                >
                  {activePlaying ? (
                    <Pause className="h-5 w-5 fill-current" />
                  ) : (
                    <Play className="h-5 w-5 translate-x-0.5 fill-current" />
                  )}
                </button>

                <div className="absolute bottom-4 left-4 right-20">
                  <p className="text-xs font-medium text-[#f1c27a]">Featured Single</p>
                  <p className="mt-0.5 font-display text-lg font-semibold text-[#f4f3ef] truncate">
                    {featuredTrack.title}
                  </p>
                </div>
              </div>

              <div className="mt-3 flex items-center justify-between px-1 text-xs text-[#a1a1aa]">
                <span className="inline-flex items-center gap-1.5">
                  <Disc3 className="h-3.5 w-3.5 text-[#e5a044]" />
                  <span>{ARTIST.label}</span>
                </span>
                <span className="font-mono tabular-nums">
                  {featuredTrack.keySignature} · {featuredTrack.bpm} BPM
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Key Facts Strip Below the Split */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 sm:grid-cols-4">
          <div>
            <p className="font-mono text-xl font-medium tabular-nums text-[#f4f3ef]">6 Releases</p>
            <p className="mt-1 text-xs text-[#8f8f99]">2 Albums · 2 EPs · 2 Singles</p>
          </div>
          <div>
            <p className="font-mono text-xl font-medium tabular-nums text-[#f4f3ef]">2027 Tour</p>
            <p className="mt-1 text-xs text-[#8f8f99]">North American Club Dates</p>
          </div>
          <div>
            <p className="font-mono text-xl font-medium tabular-nums text-[#f4f3ef]">¼-Inch Tape</p>
            <p className="mt-1 text-xs text-[#8f8f99]">Analog Live-Room Tracking</p>
          </div>
          <div>
            <p className="font-mono text-xl font-medium tabular-nums text-[#f4f3ef]">Est. {ARTIST.formed}</p>
            <p className="mt-1 text-xs text-[#8f8f99]">Independent · {ARTIST.location}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
