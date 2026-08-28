"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { Play, Pause, SkipBack, SkipForward, ArrowUpRight } from "lucide-react";
import { spotifyPlaylist, type SpotifyTrack } from "@/lib/data";

// Custom Spotify Icon SVG component
function SpotifyIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0C5.373 0 0 5.373 0 12s5.373 12 12 12 12-5.373 12-12S18.627 0 12 0zm5.485 17.306c-.215.353-.674.464-1.026.25-2.812-1.718-6.352-2.107-10.52-1.155-.403.092-.806-.16-.898-.563-.092-.403.16-.806.563-.898 4.567-1.042 8.473-.598 11.63 1.339.353.216.464.675.251 1.027zm1.464-3.255c-.27.44-.848.577-1.288.307-3.22-1.978-8.128-2.55-11.936-1.393-.497.151-1.026-.135-1.177-.632-.151-.497.135-1.026.632-1.177 4.354-1.32 9.772-.682 13.462 1.587.44.27.577.848.307 1.308zm.126-3.39c-3.86-2.292-10.228-2.504-13.9-1.39-.592.18-1.222-.154-1.402-.746-.18-.592.154-1.222.746-1.402 4.225-1.283 11.258-1.036 15.703 1.602.533.316.708 1.008.392 1.541-.316.533-1.008.708-1.539.395z" />
    </svg>
  );
}

export function NowPlayingWidget() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(spotifyPlaylist[0]?.duration || 279);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const isPlayingRef = useRef(isPlaying);
  isPlayingRef.current = isPlaying;

  const track: SpotifyTrack = spotifyPlaylist[currentIdx] || spotifyPlaylist[0];

  const handleNext = useCallback(() => {
    setCurrentTime(0);
    setCurrentIdx((prev) => (prev + 1) % spotifyPlaylist.length);
  }, []);

  const handlePrev = useCallback(() => {
    setCurrentTime(0);
    setCurrentIdx((prev) => (prev - 1 + spotifyPlaylist.length) % spotifyPlaylist.length);
  }, []);

  // Initialize and handle Audio Element
  useEffect(() => {
    const audio = new Audio();
    audio.src = track.audioUrl;
    audio.crossOrigin = "anonymous";
    audioRef.current = audio;

    // Set initial duration from track config
    setDuration(track.duration || 279);

    const handleLoadedMetadata = () => {
      if (audio.duration && !isNaN(audio.duration) && isFinite(audio.duration)) {
        setDuration(Math.round(audio.duration));
      }
    };

    const handleTimeUpdate = () => {
      if (audio.currentTime !== undefined) {
        setCurrentTime(audio.currentTime);
      }
    };

    const handleEnded = () => {
      handleNext();
    };

    audio.addEventListener("loadedmetadata", handleLoadedMetadata);
    audio.addEventListener("timeupdate", handleTimeUpdate);
    audio.addEventListener("ended", handleEnded);

    // If already playing, automatically play next track
    if (isPlayingRef.current) {
      audio
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(true));
    }

    return () => {
      audio.pause();
      audio.removeEventListener("loadedmetadata", handleLoadedMetadata);
      audio.removeEventListener("timeupdate", handleTimeUpdate);
      audio.removeEventListener("ended", handleEnded);
      if (synthIntervalRef.current) clearInterval(synthIntervalRef.current);
    };
  }, [currentIdx, track, handleNext]);

  // Handle Play / Pause
  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
      if (synthIntervalRef.current) clearInterval(synthIntervalRef.current);
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
        })
        .catch(() => {
          // Fallback timer if browser blocks audio autoplay/CORS
          setIsPlaying(true);
          if (synthIntervalRef.current) clearInterval(synthIntervalRef.current);
          synthIntervalRef.current = setInterval(() => {
            setCurrentTime((t) => {
              const next = t + 1;
              if (next >= duration) {
                handleNext();
                return 0;
              }
              return next;
            });
          }, 1000);
        });
    }
  };

  // Scrub / Seek Progress Bar handler
  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickRatio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    const newTime = clickRatio * duration;

    setCurrentTime(newTime);
    if (audioRef.current) {
      try {
        audioRef.current.currentTime = newTime;
      } catch {
        // ignore seek error if audio hasn't buffered yet
      }
    }
  };

  // Format seconds to mm:ss (e.g. 279 -> 4:39)
  const formatTime = (secs: number) => {
    const safeSecs = Math.max(0, Math.floor(secs));
    const m = Math.floor(safeSecs / 60);
    const s = Math.floor(safeSecs % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  const progressPercent = Math.min(100, Math.max(0, (currentTime / (duration || 1)) * 100));

  return (
    <div className="relative flex w-[350px] flex-col rounded-3xl border border-hairline bg-paper p-5 shadow-[0_1px_2px_rgba(21,23,27,0.04),0_12px_32px_-10px_rgba(21,23,27,0.1)]">
      {/* Top Header: Spotify Branding + Equalizer */}
      <div className="flex items-center justify-between">
        <a
          href={track.spotifyUrl}
          target="_blank"
          rel="noreferrer"
          className="group flex items-center gap-2 text-[#1DB954] transition hover:opacity-80"
          title="Open in Spotify"
        >
          <SpotifyIcon className="h-4 w-4" />
          <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-ink">
            Spotify
          </span>
          <span className="flex h-1.5 w-1.5 rounded-full bg-[#1DB954] animate-pulse" />
        </a>

        {/* Dynamic Equalizer Bars */}
        <div className="flex h-4 items-end gap-0.5">
          <span
            className={`w-0.5 rounded-full bg-[#1DB954] transition-all duration-300 ${
              isPlaying ? "h-4 animate-[bounce_0.8s_ease-in-out_infinite]" : "h-1.5"
            }`}
          />
          <span
            className={`w-0.5 rounded-full bg-[#1DB954] transition-all duration-300 ${
              isPlaying ? "h-3 animate-[bounce_1.1s_ease-in-out_infinite]" : "h-2"
            }`}
          />
          <span
            className={`w-0.5 rounded-full bg-[#1DB954] transition-all duration-300 ${
              isPlaying ? "h-4.5 animate-[bounce_0.9s_ease-in-out_infinite]" : "h-1"
            }`}
          />
          <span
            className={`w-0.5 rounded-full bg-[#1DB954] transition-all duration-300 ${
              isPlaying ? "h-2.5 animate-[bounce_1.2s_ease-in-out_infinite]" : "h-1.5"
            }`}
          />
        </div>
      </div>

      {/* Main Track Info */}
      <div className="mt-4 flex items-center gap-3.5">
        {/* Album Artwork: Clean & Crisp without blinking overlay */}
        <div
          className={`relative flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br ${track.gradient} shadow-md`}
        >
          {track.coverImage ? (
            <Image
              src={track.coverImage}
              alt={track.title}
              fill
              sizes="56px"
              className="object-cover"
              unoptimized
            />
          ) : (
            <SpotifyIcon className="h-7 w-7 text-white/80" />
          )}
        </div>

        {/* Track Title & Artist */}
        <div className="min-w-0 flex-1">
          <a
            href={track.spotifyUrl}
            target="_blank"
            rel="noreferrer"
            className="group flex items-center gap-1 font-display text-[15px] font-bold text-ink hover:text-[#1DB954] transition truncate"
          >
            <span className="truncate">{track.title}</span>
            <ArrowUpRight className="h-3 w-3 shrink-0 opacity-0 transition group-hover:opacity-100" />
          </a>
          <p className="truncate font-mono text-[11px] text-ink-muted">
            {track.artist}
          </p>
          <p className="truncate font-mono text-[10px] text-ink-faint">
            {track.album}
          </p>
        </div>
      </div>

      {/* Progress Bar & Seek Timer */}
      <div className="mt-4">
        {/* Clickable Seek Bar with expanded hit-target */}
        <div
          onClick={handleSeek}
          className="group relative cursor-pointer py-1.5"
        >
          <div className="relative h-1.5 w-full overflow-hidden rounded-full bg-paper-raised transition group-hover:h-2">
            <div
              className="h-full rounded-full bg-[#1DB954] transition-all duration-100 ease-linear"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>

        <div className="flex items-center justify-between font-mono text-[9.5px] text-ink-faint">
          <span>{formatTime(currentTime)}</span>
          <span>{formatTime(duration)}</span>
        </div>
      </div>

      {/* Spotify Audio Controls */}
      <div className="mt-2 flex items-center justify-center gap-4">
        <button
          onClick={handlePrev}
          aria-label="Previous track"
          className="flex h-8 w-8 items-center justify-center rounded-full text-ink-muted transition hover:text-ink active:scale-90"
        >
          <SkipBack className="h-4 w-4" />
        </button>

        <button
          onClick={togglePlay}
          aria-label={isPlaying ? "Pause" : "Play"}
          className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1DB954] text-white shadow-md transition hover:scale-105 active:scale-95"
        >
          {isPlaying ? (
            <Pause className="h-4 w-4 fill-white" />
          ) : (
            <Play className="h-4 w-4 fill-white translate-x-0.5" />
          )}
        </button>

        <button
          onClick={handleNext}
          aria-label="Next track"
          className="flex h-8 w-8 items-center justify-center rounded-full text-ink-muted transition hover:text-ink active:scale-90"
        >
          <SkipForward className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
}
