import { useState } from 'react';
import { Check, Copy, Download } from 'lucide-react';
import {
  ARTIST,
  PRESS_PHOTOS,
  PRESS_QUOTES,
  PressPhoto,
  TECHNICAL_RIDER,
} from '../data/artistData';

export function EpkSection() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});

  const handleCopyQuote = async (id: string, quoteText: string, source: string) => {
    const formatted = `"${quoteText}" — ${source}`;
    try {
      await navigator.clipboard.writeText(formatted);
    } catch {
      // Fallback for restricted clipboard environments
      const textarea = document.createElement('textarea');
      textarea.value = formatted;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedId(id);
    window.setTimeout(() => {
      setCopiedId((prev) => (prev === id ? null : prev));
    }, 2200);
  };

  const renderPhotoThumb = (photo: PressPhoto) => {
    const aspectClass =
      photo.aspect === '16/9'
        ? 'aspect-video'
        : photo.aspect === '4/3'
          ? 'aspect-[4/3]'
          : 'aspect-square';

    if (failedPhotos[photo.id]) {
      return (
        <div
          className={`flex w-full items-center justify-center bg-[#141419] p-4 text-center text-xs text-[#8f8f99] ${aspectClass}`}
        >
          <span>{photo.title}</span>
        </div>
      );
    }

    return (
      <div className={`relative w-full overflow-hidden bg-[#0a0a0d] ${aspectClass}`}>
        <img
          src={photo.src}
          alt={photo.title}
          referrerPolicy="no-referrer"
          onError={() =>
            setFailedPhotos((prev) => ({
              ...prev,
              [photo.id]: true,
            }))
          }
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  };

  return (
    <section id="epk" className="border-b border-white/10 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-[#e5a044]">Electronic Press Kit</p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f4f3ef] sm:text-4xl">
            Biography, Press &amp; Technical Rider
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
            Approved copy, press photography, stage plot, and input specifications for promoters,
            venues, and editorial publications.
          </p>
        </div>

        {/* Bio & Press Quotes Split */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Artist Bio & Members */}
          <div className="lg:col-span-6">
            <h3 className="font-display text-xl font-semibold text-[#f4f3ef]">Artist Bio</h3>
            <p className="mt-4 text-base leading-relaxed text-[#d4d4d8]">
              {ARTIST.bioShort}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#a1a1aa]">
              {ARTIST.bioExtended}
            </p>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs font-medium text-[#8f8f99]">Lineup</p>
              <dl className="mt-3 divide-y divide-white/10">
                {ARTIST.members.map((member) => (
                  <div
                    key={member.name}
                    className="flex flex-col justify-between gap-1 py-2.5 sm:flex-row sm:items-center"
                  >
                    <dt className="text-sm font-medium text-[#f4f3ef]">{member.name}</dt>
                    <dd className="text-xs text-[#9ca3af]">{member.role}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>

          {/* Copyable Press Quotes */}
          <div className="flex flex-col gap-6 lg:col-span-6">
            <h3 className="font-display text-xl font-semibold text-[#f4f3ef]">Press Quotes</h3>
            {PRESS_QUOTES.map((item) => {
              const isCopied = copiedId === item.id;
              return (
                <blockquote
                  key={item.id}
                  className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#0f0f14] p-6"
                >
                  <p className="font-display text-lg leading-snug text-[#f4f3ef]">
                    “{item.quote}”
                  </p>
                  <footer className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <div className="text-xs text-[#a1a1aa]">
                      <span className="font-medium text-[#e4e4e7]">{item.source}</span>
                      <span className="mx-1.5 text-[#52525b]" aria-hidden="true">·</span>
                      <span>{item.author}</span>
                      <span className="mx-1.5 text-[#52525b]" aria-hidden="true">·</span>
                      <span>{item.date}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopyQuote(item.id, item.quote, item.source)}
                      className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-md border px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a044] ${
                        isCopied
                          ? 'border-[#e5a044]/60 bg-[#e5a044]/15 text-[#f6cb85]'
                          : 'border-white/15 text-[#d4d4d8] hover:border-white/30 hover:text-[#f4f3ef]'
                      }`}
                    >
                      {isCopied ? (
                        <>
                          <Check className="h-3.5 w-3.5" />
                          <span>Quote Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" />
                          <span>Copy Quote</span>
                        </>
                      )}
                    </button>
                  </footer>
                </blockquote>
              );
            })}
          </div>
        </div>

        {/* High-Resolution Press Photos */}
        <div className="mt-16 border-t border-white/10 pt-14">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h3 className="font-display text-xl font-semibold text-[#f4f3ef]">
                Press Photography
              </h3>
              <p className="mt-1 text-sm text-[#a1a1aa]">
                Cleared for editorial, venue listings, and festival posters with credit.
              </p>
            </div>
            <p className="text-xs text-[#8f8f99]">
              Press inquiries: <span className="font-mono text-[#d4d4d8]">{ARTIST.pressEmail}</span>
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {PRESS_PHOTOS.map((photo) => (
              <figure
                key={photo.id}
                className="group flex flex-col overflow-hidden rounded-xl border border-white/10 bg-[#0f0f14]"
              >
                {renderPhotoThumb(photo)}
                <figcaption className="flex flex-1 flex-col justify-between p-4">
                  <div>
                    <p className="font-display text-base font-semibold text-[#f4f3ef]">
                      {photo.title}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#a1a1aa]">
                      {photo.caption}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3 text-xs">
                    <span className="font-mono text-[11px] text-[#8f8f99]">
                      {photo.dimensions}
                    </span>
                    <a
                      href={photo.src}
                      download={photo.fileName}
                      className="inline-flex min-h-[32px] items-center gap-1.5 font-medium text-[#e5a044] whitespace-nowrap shrink-0 transition-colors hover:text-[#f6cb85] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a044]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>Download</span>
                    </a>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>

        {/* Stage Plot & Technical Rider */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-white/10 pt-14 lg:grid-cols-12">
          {/* Vector Stage Plot */}
          <div className="lg:col-span-5">
            <h3 className="font-display text-xl font-semibold text-[#f4f3ef]">
              Stage Plot
            </h3>
            <p className="mt-1 text-sm text-[#a1a1aa]">
              Standard trio footprint: 18 ft wide × 12 ft deep. Audience faces top edge.
            </p>

            <div className="mt-5 rounded-xl border border-white/10 bg-[#0f0f14] p-4">
              <svg
                viewBox="0 0 360 240"
                className="h-auto w-full"
                role="img"
                aria-label="Glass Harbor trio stage plot diagram"
              >
                {/* Stage deck */}
                <rect
                  x="16"
                  y="32"
                  width="328"
                  height="184"
                  rx="8"
                  fill="#09090d"
                  stroke="rgba(255,255,255,0.16)"
                  strokeWidth="1.2"
                />
                {/* Downstage label */}
                <text
                  x="180"
                  y="20"
                  textAnchor="middle"
                  fill="#9ca3af"
                  fontSize="10"
                  fontFamily="JetBrains Mono, monospace"
                >
                  DOWNSTAGE / AUDIENCE
                </text>

                {/* Monitors */}
                <rect x="64" y="42" width="44" height="12" rx="2" fill="#1d1d24" stroke="#e5a044" strokeOpacity="0.6" />
                <text x="86" y="66" textAnchor="middle" fill="#a1a1aa" fontSize="8" fontFamily="JetBrains Mono, monospace">WEDGE 1</text>

                <rect x="158" y="42" width="44" height="12" rx="2" fill="#1d1d24" stroke="#e5a044" strokeOpacity="0.6" />
                <text x="180" y="66" textAnchor="middle" fill="#a1a1aa" fontSize="8" fontFamily="JetBrains Mono, monospace">WEDGE 2</text>

                <rect x="252" y="42" width="44" height="12" rx="2" fill="#1d1d24" stroke="#e5a044" strokeOpacity="0.6" />
                <text x="274" y="66" textAnchor="middle" fill="#a1a1aa" fontSize="8" fontFamily="JetBrains Mono, monospace">WEDGE 3</text>

                {/* Stage Left: Clara Synth Rig */}
                <rect x="44" y="88" width="90" height="58" rx="6" fill="#15151c" stroke="rgba(255,255,255,0.22)" />
                <text x="89" y="113" textAnchor="middle" fill="#f4f3ef" fontSize="11" fontWeight="600" fontFamily="DM Sans, sans-serif">
                  Clara
                </text>
                <text x="89" y="129" textAnchor="middle" fill="#e5a044" fontSize="9" fontFamily="JetBrains Mono, monospace">
                  SYNTH / VOX
                </text>

                {/* Stage Right: Devon Guitar & Amp */}
                <rect x="226" y="88" width="90" height="58" rx="6" fill="#15151c" stroke="rgba(255,255,255,0.22)" />
                <text x="271" y="113" textAnchor="middle" fill="#f4f3ef" fontSize="11" fontWeight="600" fontFamily="DM Sans, sans-serif">
                  Devon
                </text>
                <text x="271" y="129" textAnchor="middle" fill="#e5a044" fontSize="9" fontFamily="JetBrains Mono, monospace">
                  GTR / VOX
                </text>

                {/* Upstage Center: Tomasz Drums */}
                <rect x="128" y="142" width="104" height="56" rx="6" fill="#15151c" stroke="rgba(255,255,255,0.22)" />
                <text x="180" y="166" textAnchor="middle" fill="#f4f3ef" fontSize="11" fontWeight="600" fontFamily="DM Sans, sans-serif">
                  Tomasz
                </text>
                <text x="180" y="182" textAnchor="middle" fill="#e5a044" fontSize="9" fontFamily="JetBrains Mono, monospace">
                  DRUMS / PAD
                </text>

                {/* Power Drops */}
                <circle cx="38" cy="196" r="5" fill="#e5a044" fillOpacity="0.85" />
                <text x="50" y="199" fill="#9ca3af" fontSize="8" fontFamily="JetBrains Mono, monospace">AC QUAD</text>

                <circle cx="322" cy="196" r="5" fill="#e5a044" fillOpacity="0.85" />
                <text x="272" y="199" fill="#9ca3af" fontSize="8" fontFamily="JetBrains Mono, monospace">AC QUAD</text>
              </svg>
            </div>
          </div>

          {/* Input List Table */}
          <div className="lg:col-span-7">
            <h3 className="font-display text-xl font-semibold text-[#f4f3ef]">
              Technical Rider Summary
            </h3>
            <p className="mt-1 text-sm text-[#a1a1aa]">
              12-channel input overview. Warm tungsten backline lighting preferred; no strobes.
            </p>

            <div className="mt-5 overflow-x-auto rounded-xl border border-white/10 bg-[#0f0f14]">
              <table className="w-full min-w-[520px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-white/10 text-xs font-medium text-[#8f8f99]">
                    <th className="px-4 py-3 font-medium">Ch</th>
                    <th className="px-4 py-3 font-medium">Instrument</th>
                    <th className="px-4 py-3 font-medium">Mic / DI</th>
                    <th className="px-4 py-3 font-medium">Notes</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/10">
                  {TECHNICAL_RIDER.map((row) => (
                    <tr key={row.ch} className="transition-colors hover:bg-white/[0.02]">
                      <td className="px-4 py-3 font-mono text-xs tabular-nums text-[#e5a044]">
                        {row.ch}
                      </td>
                      <td className="px-4 py-3 font-medium text-[#f4f3ef]">
                        {row.instrument}
                      </td>
                      <td className="px-4 py-3 text-xs text-[#d4d4d8]">
                        {row.micOrDi}
                      </td>
                      <td className="px-4 py-3 text-xs text-[#9ca3af]">
                        {row.notes}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
