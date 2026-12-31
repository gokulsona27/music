import { useState } from 'react';
import { Disc3 } from 'lucide-react';

interface ReleaseCoverProps {
  src?: string;
  variant?: 'tidal-lines' | 'tape-reel';
  alt: string;
  title?: string;
  className?: string;
}

/**
 * Renders local relative album art with graceful fallback and bespoke SVG
 * sleeves for archival catalog items.
 */
export function ReleaseCover({
  src,
  variant,
  alt,
  title,
  className = '',
}: ReleaseCoverProps) {
  const [imgFailed, setImgFailed] = useState(false);

  if (src && !imgFailed) {
    return (
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`h-full w-full object-cover ${className}`}
      />
    );
  }

  if (variant === 'tidal-lines') {
    return (
      <div
        className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#1b1c22] via-[#111216] to-[#292018] ${className}`}
        aria-label={alt}
        role="img"
      >
        <svg
          viewBox="0 0 320 320"
          className="h-full w-full opacity-90"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="320" height="320" fill="url(#tidalBg)" />
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <path
              key={i}
              d={`M -20 ${125 + i * 20} Q 80 ${98 + i * 16}, 160 ${125 + i * 19} T 340 ${120 + i * 20}`}
              stroke={i === 2 ? '#e5a044' : 'rgba(244,243,239,0.2)'}
              strokeWidth={i === 2 ? 2 : 1.1}
            />
          ))}
          <circle cx="222" cy="86" r="34" fill="#e5a044" fillOpacity="0.22" />
          <circle cx="222" cy="86" r="14" fill="#e5a044" fillOpacity="0.72" />
          <defs>
            <linearGradient id="tidalBg" x1="0" y1="0" x2="320" y2="320" gradientUnits="userSpaceOnUse">
              <stop stopColor="#1c1f26" />
              <stop offset="1" stopColor="#0b0b0e" />
            </linearGradient>
          </defs>
        </svg>
      </div>
    );
  }

  if (variant === 'tape-reel') {
    return (
      <div
        className={`relative flex h-full w-full items-center justify-center overflow-hidden bg-gradient-to-br from-[#191512] via-[#101014] to-[#0a0a0c] ${className}`}
        aria-label={alt}
        role="img"
      >
        <svg
          viewBox="0 0 320 320"
          className="h-full w-full"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect x="28" y="42" width="264" height="236" rx="14" stroke="rgba(244,243,239,0.14)" strokeWidth="1.2" />
          <circle cx="116" cy="146" r="56" stroke="rgba(244,243,239,0.28)" strokeWidth="1.5" />
          <circle cx="116" cy="146" r="18" stroke="#e5a044" strokeWidth="2" />
          <circle cx="204" cy="146" r="56" stroke="rgba(244,243,239,0.28)" strokeWidth="1.5" />
          <circle cx="204" cy="146" r="18" stroke="rgba(244,243,239,0.55)" strokeWidth="1.5" />
          <line x1="72" y1="234" x2="248" y2="234" stroke="rgba(244,243,239,0.18)" strokeWidth="1" />
          <line x1="72" y1="234" x2="178" y2="234" stroke="#e5a044" strokeWidth="2.5" />
          <circle cx="116" cy="146" r="4" fill="#e5a044" />
          <circle cx="204" cy="146" r="4" fill="#f4f3ef" fillOpacity="0.6" />
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-[#1d1916] to-[#0c0c10] p-4 text-center text-[#a1a1aa] ${className}`}
      aria-label={alt}
    >
      <Disc3 className="h-8 w-8 text-[#e5a044]/75" />
      {title && <span className="font-display text-sm font-medium text-[#f4f3ef]">{title}</span>}
    </div>
  );
}
