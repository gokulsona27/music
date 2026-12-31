import { useCallback, useEffect, useState } from 'react';
import { AudioPlayer } from './components/AudioPlayer';
import { ContactSection } from './components/ContactSection';
import { Discography } from './components/Discography';
import { EpkSection } from './components/EpkSection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { TourSection } from './components/TourSection';
import { RELEASES, TOUR_DATES, TRACKS } from './data/artistData';
import { audioEngine } from './lib/audioEngine';

export default function App() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [volume, setVolume] = useState(0.72);
  const [isMuted, setIsMuted] = useState(false);

  const currentTrack = TRACKS[currentTrackIndex] ?? TRACKS[0];
  const featuredTrack = TRACKS[0];

  // Clean up Web Audio scheduler on unmount
  useEffect(() => {
    return () => {
      audioEngine.stop();
    };
  }, []);

  // Sync volume & mute to synth engine
  useEffect(() => {
    audioEngine.setVolume(volume, isMuted);
  }, [volume, isMuted]);

  const selectTrack = useCallback((index: number, autoPlay: boolean) => {
    const normalized = ((index % TRACKS.length) + TRACKS.length) % TRACKS.length;
    const nextTrack = TRACKS[normalized];
    setCurrentTrackIndex(normalized);
    setCurrentTime(0);

    if (autoPlay) {
      audioEngine.start(nextTrack, 0);
      setIsPlaying(true);
    } else {
      audioEngine.stop();
      setIsPlaying(false);
    }
  }, []);

  // Advance elapsed playback timer and skip to next track when finished
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setCurrentTime((prev) => {
        if (prev + 0.5 >= currentTrack.durationSec) {
          selectTrack(currentTrackIndex + 1, true);
          return 0;
        }
        return prev + 0.5;
      });
    }, 500);

    return () => window.clearInterval(timer);
  }, [isPlaying, currentTrack.durationSec, currentTrackIndex, selectTrack]);

  const handleTogglePlay = useCallback(() => {
    if (isPlaying) {
      audioEngine.stop();
      setIsPlaying(false);
    } else {
      const approxStep = Math.floor((currentTime / (60 / currentTrack.synth.bpm)) * 2);
      audioEngine.start(currentTrack, approxStep);
      setIsPlaying(true);
    }
  }, [isPlaying, currentTrack, currentTime]);

  const handlePlayTrackById = useCallback(
    (trackId: string) => {
      const targetIndex = TRACKS.findIndex((t) => t.id === trackId);
      if (targetIndex === -1) return;

      if (targetIndex === currentTrackIndex) {
        handleTogglePlay();
      } else {
        selectTrack(targetIndex, true);
      }
    },
    [currentTrackIndex, handleTogglePlay, selectTrack]
  );

  const handleSeek = useCallback(
    (timeSec: number) => {
      const clamped = Math.max(0, Math.min(currentTrack.durationSec, timeSec));
      setCurrentTime(clamped);
      if (isPlaying) {
        const approxStep = Math.floor((clamped / (60 / currentTrack.synth.bpm)) * 2);
        audioEngine.start(currentTrack, approxStep);
      }
    },
    [currentTrack, isPlaying]
  );

  const handleVolumeChange = useCallback((val: number) => {
    setVolume(val);
    if (val > 0) setIsMuted(false);
  }, []);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => !prev);
  }, []);

  return (
    <div className="min-h-screen bg-[#08080a] text-[#f4f3ef]">
      <Header />

      <main>
        <Hero
          featuredTrack={featuredTrack}
          isCurrentTrack={currentTrack.id === featuredTrack.id}
          isPlaying={isPlaying}
          onPlayFeatured={() => handlePlayTrackById(featuredTrack.id)}
        />

        <Discography
          releases={RELEASES}
          currentTrackId={currentTrack.id}
          isPlaying={isPlaying}
          onPlayTrack={handlePlayTrackById}
        />

        <TourSection dates={TOUR_DATES} />

        <EpkSection />

        <ContactSection />
      </main>

      <Footer />

      <AudioPlayer
        track={currentTrack}
        isPlaying={isPlaying}
        currentTime={currentTime}
        volume={volume}
        isMuted={isMuted}
        onTogglePlay={handleTogglePlay}
        onPrev={() => selectTrack(currentTrackIndex - 1, isPlaying)}
        onNext={() => selectTrack(currentTrackIndex + 1, isPlaying)}
        onSeek={handleSeek}
        onVolumeChange={handleVolumeChange}
        onToggleMute={handleToggleMute}
      />
    </div>
  );
}
