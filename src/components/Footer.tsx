import { ARTIST } from '../data/artistData';

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#08080a] pt-10 pb-24 sm:pb-28">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center lg:px-8">
        <div>
          <p className="font-display text-base font-semibold text-[#f4f3ef]">
            {ARTIST.name}
          </p>
          <p className="mt-1 text-xs text-[#8f8f99]">
            © {new Date().getFullYear()} {ARTIST.name} · {ARTIST.label} · {ARTIST.location}
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-[#9ca3af]"
        >
          <a href="#music" className="transition-colors hover:text-[#f4f3ef]">
            Music
          </a>
          <a href="#tour" className="transition-colors hover:text-[#f4f3ef]">
            Tour
          </a>
          <a href="#epk" className="transition-colors hover:text-[#f4f3ef]">
            Press Kit
          </a>
          <a href="#contact" className="transition-colors hover:text-[#f4f3ef]">
            Contact
          </a>
          <a href="#top" className="transition-colors hover:text-[#e5a044]">
            Back to top
          </a>
        </nav>
      </div>
    </footer>
  );
}
