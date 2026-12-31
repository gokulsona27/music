export type ReleaseCategory = 'All' | 'Albums' | 'EPs' | 'Singles';
export type ReleaseType = 'Album' | 'EP' | 'Single';
export type TicketStatus = 'Tickets Available' | 'Low Tickets' | 'Sold Out';

export interface SynthRecipe {
  bpm: number;
  chords: number[][]; // Frequencies in Hz for lush ambient pads
  bassline: number[]; // Bass notes per bar
  arpeggio: number[]; // Gentle upper melodic plucks
  cutoffHz: number;
  waveform: OscillatorType;
}

export interface Track {
  id: string;
  title: string;
  releaseId: string;
  releaseTitle: string;
  releaseYear: number;
  durationSec: number;
  coverSrc?: string;
  coverVariant?: 'tidal-lines' | 'tape-reel';
  keySignature: string;
  bpm: number;
  synth: SynthRecipe;
}

export interface Release {
  id: string;
  title: string;
  type: ReleaseType;
  year: number;
  catalogNo: string;
  trackCount: number;
  runtime: string;
  coverSrc?: string;
  coverVariant?: 'tidal-lines' | 'tape-reel';
  description: string;
  leadTrackId: string;
  streamingUrl: string;
}

export interface TourDate {
  id: string;
  date: string;
  isoDate: string;
  city: string;
  region: string;
  venue: string;
  status: TicketStatus;
  ticketUrl: string;
  support?: string;
  isPast: boolean;
}

export interface PressQuote {
  id: string;
  quote: string;
  source: string;
  author: string;
  date: string;
}

export interface PressPhoto {
  id: string;
  title: string;
  caption: string;
  src: string;
  dimensions: string;
  fileName: string;
  credit: string;
  aspect: '16/9' | '4/3' | '1/1';
}

export interface StreamingPlatform {
  id: string;
  name: string;
  url: string;
}

export interface RiderChannel {
  ch: string;
  instrument: string;
  micOrDi: string;
  stand: string;
  notes: string;
}

export const ARTIST = {
  name: 'Glass Harbor',
  tagline: 'Analog Dream-Pop & Alt-Electronic',
  location: 'Portland, OR',
  formed: '2021',
  members: [
    { name: 'Clara Lind', role: 'Vocals, Modular Synth, Keys' },
    { name: 'Devon Park', role: 'Baritone Guitar, Bass, Tape Loops' },
    { name: 'Tomasz Nowak', role: 'Acoustic Drums, Sampling Pads' },
  ],
  bioShort:
    'Formed in a rain-drenched former boathouse along the Willamette River, Glass Harbor records directly to quarter-inch magnetic tape to fuse coastal dream-pop melodies with warm analog electronics.',
  bioExtended:
    'Across two full-length albums and a series of late-night studio EPs, trio Clara Lind, Devon Park, and Tomasz Nowak favor tactile instruments over sterile presets. Their live shows pair shimmering baritone guitar and live-patched modular sequences with dynamic acoustic drumming and intimate tungsten lighting—turning small rooms and historic theaters alike into immersive listening spaces.',
  featuredReleaseId: 'salt-tungsten',
  featuredLabel: 'New Single · Out Now',
  heroCover: './images/salt-tungsten.jpg',
  bookingEmail: 'booking@glassharbormusic.example',
  pressEmail: 'press@glassharbormusic.example',
  label: 'Harbor Signal Records',
};

export const STREAMING_PLATFORMS: StreamingPlatform[] = [
  { id: 'spotify', name: 'Spotify', url: 'https://open.spotify.com' },
  { id: 'apple', name: 'Apple Music', url: 'https://music.apple.com' },
  { id: 'youtube', name: 'YouTube', url: 'https://music.youtube.com' },
  { id: 'soundcloud', name: 'SoundCloud', url: 'https://soundcloud.com' },
  { id: 'bandcamp', name: 'Bandcamp', url: 'https://bandcamp.com' },
];

export const TRACKS: Track[] = [
  {
    id: 'trk-salt-tungsten',
    title: 'Salt & Tungsten',
    releaseId: 'salt-tungsten',
    releaseTitle: 'Salt & Tungsten',
    releaseYear: 2026,
    durationSec: 234,
    coverSrc: './images/salt-tungsten.jpg',
    keySignature: 'F# min',
    bpm: 92,
    synth: {
      bpm: 92,
      // F#m9 -> Dmaj7 -> E6 -> C#m7
      chords: [
        [185.0, 220.0, 277.18, 329.63],
        [146.83, 220.0, 277.18, 369.99],
        [164.81, 246.94, 277.18, 329.63],
        [138.59, 207.65, 246.94, 329.63],
      ],
      bassline: [92.5, 73.42, 82.41, 69.3],
      arpeggio: [369.99, 440.0, 554.37, 493.88, 659.25, 554.37, 440.0, 329.63],
      cutoffHz: 920,
      waveform: 'triangle',
    },
  },
  {
    id: 'trk-low-tide',
    title: 'Low Tide Broadcast',
    releaseId: 'low-tide-broadcast',
    releaseTitle: 'Low Tide Broadcast',
    releaseYear: 2025,
    durationSec: 268,
    coverSrc: './images/low-tide-broadcast.jpg',
    keySignature: 'D min',
    bpm: 84,
    synth: {
      bpm: 84,
      // Dm9 -> Bbmaj7 -> Gm7 -> A7sus4
      chords: [
        [146.83, 220.0, 261.63, 329.63],
        [116.54, 174.61, 220.0, 293.66],
        [196.0, 233.08, 293.66, 349.23],
        [164.81, 220.0, 293.66, 329.63],
      ],
      bassline: [73.42, 58.27, 98.0, 55.0],
      arpeggio: [293.66, 349.23, 440.0, 523.25, 440.0, 349.23, 329.63, 261.63],
      cutoffHz: 780,
      waveform: 'sine',
    },
  },
  {
    id: 'trk-after-midnight',
    title: 'Tape Loop 04 (Midnight)',
    releaseId: 'rooms-after-midnight',
    releaseTitle: 'Rooms After Midnight',
    releaseYear: 2024,
    durationSec: 206,
    coverSrc: './images/rooms-after-midnight.jpg',
    keySignature: 'A min',
    bpm: 78,
    synth: {
      bpm: 78,
      // Am9 -> Fmaj7 -> Dm9 -> Em7
      chords: [
        [220.0, 261.63, 329.63, 392.0],
        [174.61, 220.0, 261.63, 329.63],
        [146.83, 220.0, 261.63, 349.23],
        [164.81, 196.0, 246.94, 293.66],
      ],
      bassline: [55.0, 87.31, 73.42, 82.41],
      arpeggio: [329.63, 392.0, 493.88, 440.0, 523.25, 392.0, 329.63, 261.63],
      cutoffHz: 680,
      waveform: 'triangle',
    },
  },
  {
    id: 'trk-copper-rain',
    title: 'Copper Rain',
    releaseId: 'copper-rain',
    releaseTitle: 'Copper Rain',
    releaseYear: 2023,
    durationSec: 219,
    coverSrc: './images/copper-rain.jpg',
    keySignature: 'C maj',
    bpm: 98,
    synth: {
      bpm: 98,
      // Cmaj9 -> Am7 -> Fmaj7 -> G6
      chords: [
        [130.81, 196.0, 246.94, 293.66],
        [110.0, 164.81, 196.0, 261.63],
        [174.61, 220.0, 261.63, 329.63],
        [196.0, 246.94, 293.66, 329.63],
      ],
      bassline: [65.41, 55.0, 87.31, 98.0],
      arpeggio: [392.0, 493.88, 587.33, 523.25, 659.25, 493.88, 392.0, 329.63],
      cutoffHz: 1120,
      waveform: 'sine',
    },
  },
  {
    id: 'trk-concrete-cedar',
    title: 'Concrete & Cedar',
    releaseId: 'concrete-cedar',
    releaseTitle: 'Concrete & Cedar',
    releaseYear: 2022,
    durationSec: 281,
    coverVariant: 'tidal-lines',
    keySignature: 'E min',
    bpm: 88,
    synth: {
      bpm: 88,
      // Em9 -> Cmaj7 -> Am9 -> B7sus4
      chords: [
        [164.81, 196.0, 246.94, 293.66],
        [130.81, 196.0, 246.94, 329.63],
        [110.0, 164.81, 220.0, 261.63],
        [123.47, 185.0, 220.0, 246.94],
      ],
      bassline: [82.41, 65.41, 55.0, 61.74],
      arpeggio: [329.63, 392.0, 493.88, 587.33, 493.88, 392.0, 329.63, 246.94],
      cutoffHz: 850,
      waveform: 'triangle',
    },
  },
  {
    id: 'trk-station-four',
    title: 'Station Four (Live)',
    releaseId: 'station-four',
    releaseTitle: 'Station Four Sessions',
    releaseYear: 2021,
    durationSec: 247,
    coverVariant: 'tape-reel',
    keySignature: 'G maj',
    bpm: 74,
    synth: {
      bpm: 74,
      // Gmaj7 -> Em9 -> Cmaj9 -> D6
      chords: [
        [196.0, 246.94, 293.66, 369.99],
        [164.81, 196.0, 246.94, 329.63],
        [130.81, 196.0, 246.94, 293.66],
        [146.83, 220.0, 246.94, 293.66],
      ],
      bassline: [98.0, 82.41, 65.41, 73.42],
      arpeggio: [293.66, 369.99, 440.0, 493.88, 392.0, 329.63, 293.66, 246.94],
      cutoffHz: 720,
      waveform: 'sine',
    },
  },
];

export const RELEASES: Release[] = [
  {
    id: 'salt-tungsten',
    title: 'Salt & Tungsten',
    type: 'Single',
    year: 2026,
    catalogNo: 'HSR-014',
    trackCount: 1,
    runtime: '3:54',
    coverSrc: './images/salt-tungsten.jpg',
    description:
      'Lead single from our upcoming third LP. Built around a bowed baritone motif and saturated Juno-60 chords recorded live at dusk.',
    leadTrackId: 'trk-salt-tungsten',
    streamingUrl: 'https://bandcamp.com',
  },
  {
    id: 'low-tide-broadcast',
    title: 'Low Tide Broadcast',
    type: 'Album',
    year: 2025,
    catalogNo: 'HSR-011',
    trackCount: 10,
    runtime: '44:12',
    coverSrc: './images/low-tide-broadcast.jpg',
    description:
      'Ten nocturnal songs inspired by coastal foghorns, shortwave weather bulletins, and late-winter ferry crossings.',
    leadTrackId: 'trk-low-tide',
    streamingUrl: 'https://bandcamp.com',
  },
  {
    id: 'rooms-after-midnight',
    title: 'Rooms After Midnight',
    type: 'EP',
    year: 2024,
    catalogNo: 'HSR-009',
    trackCount: 4,
    runtime: '16:38',
    coverSrc: './images/rooms-after-midnight.jpg',
    description:
      'Four improvised instrumentals tracked straight to a Tascam 38-5050 deck during a week-long studio lock-in.',
    leadTrackId: 'trk-after-midnight',
    streamingUrl: 'https://bandcamp.com',
  },
  {
    id: 'copper-rain',
    title: 'Copper Rain',
    type: 'Single',
    year: 2023,
    catalogNo: 'HSR-007',
    trackCount: 1,
    runtime: '3:39',
    coverSrc: './images/copper-rain.jpg',
    description:
      'Brighter rhythmic pulse balanced with melancholic vocal harmonies and distant street-rain field recordings.',
    leadTrackId: 'trk-copper-rain',
    streamingUrl: 'https://bandcamp.com',
  },
  {
    id: 'concrete-cedar',
    title: 'Concrete & Cedar',
    type: 'Album',
    year: 2022,
    catalogNo: 'HSR-004',
    trackCount: 9,
    runtime: '39:45',
    coverVariant: 'tidal-lines',
    description:
      'Our debut full-length album exploring architectural reverb, dry snare textures, and quiet harmonic tension.',
    leadTrackId: 'trk-concrete-cedar',
    streamingUrl: 'https://bandcamp.com',
  },
  {
    id: 'station-four',
    title: 'Station Four Sessions',
    type: 'EP',
    year: 2021,
    catalogNo: 'HSR-001',
    trackCount: 4,
    runtime: '17:20',
    coverVariant: 'tape-reel',
    description:
      'The band’s first live-to-tape document captured on a single stereo ribbon microphone in an empty Portland hall.',
    leadTrackId: 'trk-station-four',
    streamingUrl: 'https://bandcamp.com',
  },
];

export const TOUR_DATES: TourDate[] = [
  {
    id: 'tour-1',
    date: 'Feb 14, 2027',
    isoDate: '2027-02-14',
    city: 'Portland, OR',
    region: 'US',
    venue: 'Aladdin Theater',
    support: 'w/ Pale Meridian',
    status: 'Low Tickets',
    ticketUrl: '#contact',
    isPast: false,
  },
  {
    id: 'tour-2',
    date: 'Feb 18, 2027',
    isoDate: '2027-02-18',
    city: 'Seattle, WA',
    region: 'US',
    venue: 'The Crocodile',
    support: 'w/ Pale Meridian',
    status: 'Tickets Available',
    ticketUrl: '#contact',
    isPast: false,
  },
  {
    id: 'tour-3',
    date: 'Feb 22, 2027',
    isoDate: '2027-02-22',
    city: 'Vancouver, BC',
    region: 'CA',
    venue: 'Biltmore Cabaret',
    support: 'w/ Northbound',
    status: 'Tickets Available',
    ticketUrl: '#contact',
    isPast: false,
  },
  {
    id: 'tour-4',
    date: 'Mar 04, 2027',
    isoDate: '2027-03-04',
    city: 'San Francisco, CA',
    region: 'US',
    venue: 'The Independent',
    support: 'w/ Quiet Vessels',
    status: 'Sold Out',
    ticketUrl: '#contact',
    isPast: false,
  },
  {
    id: 'tour-5',
    date: 'Mar 07, 2027',
    isoDate: '2027-03-07',
    city: 'Los Angeles, CA',
    region: 'US',
    venue: 'Lodge Room',
    support: 'w/ Quiet Vessels',
    status: 'Low Tickets',
    ticketUrl: '#contact',
    isPast: false,
  },
  {
    id: 'tour-6',
    date: 'Mar 19, 2027',
    isoDate: '2027-03-19',
    city: 'Brooklyn, NY',
    region: 'US',
    venue: 'Baby’s All Right',
    support: 'w/ Harbor Lights',
    status: 'Tickets Available',
    ticketUrl: '#contact',
    isPast: false,
  },
  // Past dates
  {
    id: 'past-1',
    date: 'Nov 12, 2026',
    isoDate: '2026-11-12',
    city: 'London, UK',
    region: 'UK',
    venue: 'The Lexington',
    status: 'Sold Out',
    ticketUrl: '#contact',
    isPast: true,
  },
  {
    id: 'past-2',
    date: 'Nov 08, 2026',
    isoDate: '2026-11-08',
    city: 'Amsterdam, NL',
    region: 'EU',
    venue: 'Paradiso Tolhuistuin',
    status: 'Sold Out',
    ticketUrl: '#contact',
    isPast: true,
  },
  {
    id: 'past-3',
    date: 'Nov 03, 2026',
    isoDate: '2026-11-03',
    city: 'Berlin, DE',
    region: 'EU',
    venue: 'Silent Green Kuppelhalle',
    status: 'Sold Out',
    ticketUrl: '#contact',
    isPast: true,
  },
  {
    id: 'past-4',
    date: 'Sep 21, 2026',
    isoDate: '2026-09-21',
    city: 'Chicago, IL',
    region: 'US',
    venue: 'Sleeping Village',
    status: 'Tickets Available',
    ticketUrl: '#contact',
    isPast: true,
  },
];

export const PRESS_QUOTES: PressQuote[] = [
  {
    id: 'q-1',
    quote:
      'Glass Harbor build cathedrals out of analog hum and rain-lit melody — the rare electronic band that breathes like a classic quartet.',
    source: 'Pacific Sound Review',
    author: 'Maya Alvarez',
    date: 'October 2026',
  },
  {
    id: 'q-2',
    quote:
      'On Salt & Tungsten, every synthesizer swell feels hand-carved and deeply human, pulling the listener straight into the control room.',
    source: 'Wire & Tape Journal',
    author: 'Jonas Lindholm',
    date: 'November 2026',
  },
];

export const PRESS_PHOTOS: PressPhoto[] = [
  {
    id: 'photo-live',
    title: 'Live Performance (Wide)',
    caption: 'Theater stage backlit silhouette during the Low Tide Broadcast tour.',
    src: './images/press-live.jpg',
    dimensions: '4800 × 2700 px · JPG',
    fileName: 'glass-harbor-live-wide.jpg',
    credit: 'Photo by Elena Torres',
    aspect: '16/9',
  },
  {
    id: 'photo-studio',
    title: 'Studio Session (Editorial)',
    caption: 'Inside the Portland boathouse studio with modular rack and tape deck.',
    src: './images/press-studio.jpg',
    dimensions: '4000 × 3000 px · JPG',
    fileName: 'glass-harbor-studio-editorial.jpg',
    credit: 'Photo by Sam Okafor',
    aspect: '4/3',
  },
  {
    id: 'photo-cover',
    title: 'Salt & Tungsten Cover Art',
    caption: 'Official square sleeve artwork for digital press and print listings.',
    src: './images/salt-tungsten.jpg',
    dimensions: '3000 × 3000 px · JPG',
    fileName: 'glass-harbor-salt-tungsten-cover.jpg',
    credit: 'Artwork by Harbor Signal',
    aspect: '1/1',
  },
];

export const TECHNICAL_RIDER: RiderChannel[] = [
  { ch: '01–02', instrument: 'Modular Synth Rack (L/R)', micOrDi: 'Stereo Radial J48 DI', stand: '—', notes: 'Line level, clean HPF at 40 Hz' },
  { ch: '03–04', instrument: 'Keys / Juno-60 (L/R)', micOrDi: 'Stereo Active DI', stand: '—', notes: 'Warm plate return optional' },
  { ch: '05', instrument: 'Baritone Guitar Amp', micOrDi: 'SM57 or e906', stand: 'Short boom', notes: 'Fender Twin Reverb on stage right' },
  { ch: '06', instrument: 'Lead Vocal (Clara)', micOrDi: 'Shure KSM9 / Beta 58A', stand: 'Tall boom', notes: 'Light hall reverb, zero harsh compression' },
  { ch: '07', instrument: 'Harmony Vocal (Devon)', micOrDi: 'Shure SM58', stand: 'Tall boom', notes: 'Gentle low-cut at 120 Hz' },
  { ch: '08–12', instrument: 'Acoustic Drum Kit', micOrDi: 'Kick / Snare / OH L+R / Pad DI', stand: 'Standard kit', notes: '3-piece kit with brushed snare focus' },
];
