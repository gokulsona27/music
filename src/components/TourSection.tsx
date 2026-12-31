import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { TicketStatus, TourDate } from '../data/artistData';

interface TourSectionProps {
  dates: TourDate[];
}

function getStatusClasses(status: TicketStatus, isPast: boolean): string {
  if (isPast) return 'text-[#8f8f99] border-white/10';
  switch (status) {
    case 'Tickets Available':
      return 'text-[#d9f99d] border-[#a3e635]/30 bg-[#a3e635]/[0.06]';
    case 'Low Tickets':
      return 'text-[#f6cb85] border-[#e5a044]/40 bg-[#e5a044]/[0.08]';
    case 'Sold Out':
      return 'text-[#d4d4d8] border-white/15 bg-white/[0.04]';
  }
}

export function TourSection({ dates }: TourSectionProps) {
  const [showPast, setShowPast] = useState(false);

  const visibleDates = dates.filter((d) => (showPast ? d.isPast : !d.isPast));
  const upcomingCount = dates.filter((d) => !d.isPast).length;
  const pastCount = dates.filter((d) => d.isPast).length;

  return (
    <section id="tour" className="border-b border-white/10 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-medium text-[#e5a044]">Live Schedule</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#f4f3ef] sm:text-4xl">
              Tour &amp; Live Dates
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#a1a1aa] sm:text-base">
              Full analog rig on every stop. For routing holds, festivals, or private showcases,
              reach out through the booking form below.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter tour dates"
            className="inline-flex w-fit items-center gap-1 rounded-lg border border-white/10 bg-[#101015] p-1"
          >
            <button
              role="tab"
              type="button"
              aria-selected={!showPast}
              onClick={() => setShowPast(false)}
              className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a044] ${
                !showPast
                  ? 'bg-[#e5a044] text-[#08080a] font-semibold'
                  : 'text-[#a1a1aa] hover:bg-white/[0.06] hover:text-[#f4f3ef]'
              }`}
            >
              Upcoming ({upcomingCount})
            </button>
            <button
              role="tab"
              type="button"
              aria-selected={showPast}
              onClick={() => setShowPast(true)}
              className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a044] ${
                showPast
                  ? 'bg-[#e5a044] text-[#08080a] font-semibold'
                  : 'text-[#a1a1aa] hover:bg-white/[0.06] hover:text-[#f4f3ef]'
              }`}
            >
              Past Shows ({pastCount})
            </button>
          </div>
        </div>

        {/* Hairline List Rows */}
        <div className="mt-10 divide-y divide-white/10 border-y border-white/10">
          {visibleDates.map((show) => (
            <div
              key={show.id}
              className="group grid grid-cols-1 items-center gap-4 py-5 transition-colors duration-150 hover:bg-white/[0.02] md:grid-cols-12 md:gap-6 md:px-3"
            >
              {/* Date */}
              <div className="md:col-span-3">
                <time
                  dateTime={show.isoDate}
                  className="font-mono text-sm font-medium tabular-nums text-[#f4f3ef]"
                >
                  {show.date}
                </time>
              </div>

              {/* Venue & City */}
              <div className="md:col-span-5">
                <p className="font-display text-lg font-semibold text-[#f4f3ef]">
                  {show.city}
                </p>
                <p className="mt-0.5 text-sm text-[#a1a1aa]">
                  <span>{show.venue}</span>
                  {show.support && (
                    <>
                      <span className="mx-1.5 text-[#52525b]" aria-hidden="true">·</span>
                      <span className="text-[#8f8f99]">{show.support}</span>
                    </>
                  )}
                </p>
              </div>

              {/* Ticket Status */}
              <div className="flex items-center justify-between gap-4 md:col-span-4 md:justify-end">
                <span
                  className={`inline-flex items-center rounded border px-2.5 py-1 text-xs font-medium whitespace-nowrap shrink-0 ${getStatusClasses(
                    show.status,
                    show.isPast
                  )}`}
                >
                  {show.isPast ? 'Played' : show.status}
                </span>

                {!show.isPast && show.status !== 'Sold Out' ? (
                  <a
                    href={show.ticketUrl}
                    className="inline-flex min-h-[38px] items-center gap-1 rounded-md border border-white/15 px-3.5 py-1.5 text-xs font-medium text-[#f4f3ef] whitespace-nowrap shrink-0 transition-colors hover:border-[#e5a044] hover:text-[#e5a044] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e5a044]"
                  >
                    <span>Tickets</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : !show.isPast ? (
                  <a
                    href="#contact"
                    className="inline-flex min-h-[38px] items-center rounded-md px-3 py-1.5 text-xs font-medium text-[#9ca3af] whitespace-nowrap shrink-0 transition-colors hover:text-[#f4f3ef]"
                  >
                    Waitlist
                  </a>
                ) : (
                  <span className="w-[74px] text-right font-mono text-xs text-[#71717a]">
                    {show.region}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
