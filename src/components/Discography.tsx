import { useState } from 'react';
import { ArrowUpRight, Pause, Play } from 'lucide-react';
import { Release, ReleaseCategory } from '../data/artistData';
import { ReleaseCover } from './ReleaseCover';

interface DiscographyProps {
  releases: Release[];
  currentTrackId: string;
  isPlaying: boolean;
  onPlayTrack: (trackId: string) => void;
}

const CATEGORIES: ReleaseCategory[] = ['All', 'Albums', 'EPs', 'Singles'];

function matchesCategory(release: Release, category: ReleaseCategory): boolean {
  if (category === 'All') return true;
  if (category === 'Albums') return release.type === 'Album';
  if (category === 'EPs') return release.type === 'EP';
  return release.type === 'Single';
}

export function Discography({
  releases,
  currentTrackId,
  isPlaying,
  onPlayTrack,
}: DiscographyProps) {
  const [activeFilter, setActiveFilter] = useState<ReleaseCategory>('All');
  const filteredReleases = releases.filter((r) => matchesCategory(r, activeFilter));

  return (
    <section id="music" className="border-b border-white/10 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-xs font-medium text-[#e5a044]">Selected Catalog</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f4f3ef] sm:text-4xl">
              Discography &amp; Studio Audio
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
              Click any release below to audition a synthesized studio sketch directly inside the
              bottom console player.
            </p>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter releases by type"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-white/10 bg-[#101015] p-1"
          >
            {CATEGORIES.map((category) => {
              const selected = activeFilter === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={selected}
                  onClick={() => setActiveFilter(category)}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a044] ${
                    selected
                      ? 'bg-[#e5a044] text-[#08080a] font-semibold'
                      : 'text-[#a1a1aa] hover:bg-white/[0.06] hover:text-[#f4f3ef]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Releases Grid */}
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filteredReleases.map((release) => {
            const isActiveTrack = currentTrackId === release.leadTrackId;
            const isTrackPlaying = isActiveTrack && isPlaying;

            return (
              <article
                key={release.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0f0f14] transition-colors duration-200 hover:border-white/25"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-[#0a0a0d]">
                  <ReleaseCover
                    src={release.coverSrc}
                    variant={release.coverVariant}
                    alt={`${release.title} cover artwork`}
                    title={release.title}
                    className="transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent opacity-85 transition-opacity duration-200 group-hover:opacity-100" />

                  <button
                    type="button"
                    onClick={() => onPlayTrack(release.leadTrackId)}
                    aria-label={
                      isTrackPlaying ? `Pause ${release.title}` : `Play ${release.title}`
                    }
                    className={`absolute bottom-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full shadow-lg transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#f4f3ef] ${
                      isTrackPlaying
                        ? 'bg-[#e5a044] text-[#08080a] scale-105'
                        : 'bg-[#0b0b0f]/90 text-[#f4f3ef] ring-1 ring-white/20 hover:bg-[#e5a044] hover:text-[#08080a] hover:ring-transparent'
                    }`}
                  >
                    {isTrackPlaying ? (
                      <Pause className="h-4 w-4 fill-current" />
                    ) : (
                      <Play className="h-4 w-4 translate-x-[1px] fill-current" />
                    )}
                  </button>
                </div>

                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-2 text-xs text-[#9ca3af]">
                    <span>
                      {release.type}
                      <span className="mx-1.5 text-[#52525b]" aria-hidden="true">·</span>
                      <span className="font-mono tabular-nums">{release.year}</span>
                    </span>
                    <span className="font-mono tabular-nums">{release.catalogNo}</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-semibold tracking-tight text-[#f4f3ef]">
                    {release.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-[#a1a1aa]">
                    {release.description}
                  </p>

                  <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                    <span className="font-mono tabular-nums text-[#8f8f99]">
                      {release.trackCount} {release.trackCount === 1 ? 'track' : 'tracks'} · {release.runtime}
                    </span>

                    <a
                      href={release.streamingUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 font-medium text-[#d4d4d8] transition-colors hover:text-[#e5a044]"
                    >
                      <span>Bandcamp</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
