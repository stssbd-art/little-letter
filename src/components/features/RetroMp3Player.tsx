"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { YouTubeSongSearch } from "@/components/features/YouTubeSongSearch";
import { useSound } from "@/components/providers/SoundProvider";
import {
  EMPTY_MIXTAPE_DRAFT,
  loadMixtapeDraft,
  saveMixtapeDraft,
} from "@/lib/mixtape-draft";
import {
  CHRISTMAS_TRACKS,
  MAX_MIXTAPE_TRACKS,
  MIX_TRACKS,
  youtubeWatchUrl,
  type MixTrack,
} from "@/lib/tracks";
import { loadYouTubeApi, type YtPlayer } from "@/lib/youtube";
import {
  MIX_FADE_LEAD_SECONDS,
  safeSetVolume,
  softMixToVideo,
} from "@/lib/youtube-mix";
import { cn } from "@/lib/utils";

const HOME_TRACKS = [...CHRISTMAS_TRACKS, ...MIX_TRACKS];
const MAX_HOME_TRACKS = HOME_TRACKS.length + 12;

export function RetroMp3Player({ className }: { className?: string }) {
  const { play } = useSound();
  const hostRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YtPlayer | null>(null);
  const indexRef = useRef(0);
  const tracksRef = useRef<MixTrack[]>(HOME_TRACKS);
  const pendingPlayIdRef = useRef<string | null>(null);
  const readyRef = useRef(false);
  const advancingRef = useRef(false);
  const fadeArmedRef = useRef(false);
  const playTrackAtRef = useRef<
    (
      list: MixTrack[],
      next: number,
      quick?: boolean,
      opts?: { silent?: boolean }
    ) => Promise<void>
  >(async () => undefined);

  const [tracks, setTracks] = useState<MixTrack[]>(HOME_TRACKS);
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [ready, setReady] = useState(false);
  const [error, setError] = useState("");
  const track = tracks[index % tracks.length] ?? tracks[0]!;

  useEffect(() => {
    indexRef.current = index;
  }, [index]);

  useEffect(() => {
    tracksRef.current = tracks;
  }, [tracks]);

  useEffect(() => {
    let cancelled = false;
    let tries = 0;

    const mountPlayer = async () => {
      const container = hostRef.current;
      if (!container) {
        if (!cancelled && tries++ < 40) {
          window.setTimeout(() => void mountPlayer(), 50);
        }
        return;
      }

      try {
        const YT = await loadYouTubeApi();
        if (cancelled) return;

        playerRef.current?.destroy();
        // Stable wrapper: YT replaces the inner node, not our React ref host.
        const mount = document.createElement("div");
        mount.style.width = "100%";
        mount.style.height = "100%";
        container.replaceChildren(mount);

        playerRef.current = new YT.Player(mount, {
          videoId: HOME_TRACKS[0]!.youtubeId,
          width: "100%",
          height: "100%",
          playerVars: {
            rel: 0,
            modestbranding: 1,
            playsinline: 1,
            controls: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (cancelled) return;
              readyRef.current = true;
              safeSetVolume(event.target, 100);
              setReady(true);
              setError("");
              const pending = pendingPlayIdRef.current;
              if (pending) {
                pendingPlayIdRef.current = null;
                try {
                  playerRef.current?.loadVideoById(pending);
                  playerRef.current?.playVideo();
                  setPlaying(true);
                } catch {
                  setError("Couldn’t start playback — tap Play.");
                }
              }
            },
            onStateChange: (event) => {
              if (cancelled) return;
              const { ENDED, PLAYING, PAUSED } = YT.PlayerState;
              if (event.data === PLAYING) {
                setPlaying(true);
                if (!advancingRef.current) {
                  safeSetVolume(event.target, 100);
                }
              }
              if (event.data === PAUSED) setPlaying(false);
              if (event.data === ENDED) {
                const list = tracksRef.current;
                if (!list.length || advancingRef.current) return;
                const next = (indexRef.current + 1) % list.length;
                void playTrackAtRef.current(list, next, false, { silent: true });
              }
            },
            onError: () => {
              if (cancelled) return;
              setError("This track couldn’t play — try Next.");
              setPlaying(false);
              const list = tracksRef.current;
              if (list.length < 2) return;
              const next = (indexRef.current + 1) % list.length;
              window.setTimeout(() => {
                if (cancelled) return;
                void playTrackAtRef.current(list, next, true, { silent: true });
              }, 400);
            },
          },
        });
      } catch {
        if (!cancelled) {
          setError("Could not load the music player. Check your connection.");
          // Allow a retry by clearing the shared API promise failure path
          setReady(false);
        }
      }
    };

    void mountPlayer();

    return () => {
      cancelled = true;
      pendingPlayIdRef.current = null;
      readyRef.current = false;
      try {
        playerRef.current?.destroy();
      } catch {
        /* ignore */
      }
      playerRef.current = null;
      setReady(false);
      setPlaying(false);
    };
  }, []);

  // Soft-mix near the end (Apple Music–style fade)
  useEffect(() => {
    if (!ready) return;
    const id = window.setInterval(() => {
      const player = playerRef.current;
      if (!player || advancingRef.current || !playing) return;
      try {
        const total = player.getDuration() || 0;
        const currentTime = player.getCurrentTime() || 0;
        const list = tracksRef.current;
        if (list.length < 2) return;
        const next = (indexRef.current + 1) % list.length;
        if (
          total > MIX_FADE_LEAD_SECONDS + 2 &&
          currentTime > 0 &&
          total - currentTime <= MIX_FADE_LEAD_SECONDS &&
          !fadeArmedRef.current
        ) {
          fadeArmedRef.current = true;
          void playTrackAtRef.current(list, next, false, { silent: true });
        }
      } catch {
        /* mid-swap */
      }
    }, 250);
    return () => window.clearInterval(id);
  }, [ready, playing]);

  async function playTrackAt(
    list: MixTrack[],
    next: number,
    quick = true,
    opts?: { silent?: boolean }
  ) {
    const nextTrack = list[next];
    if (!nextTrack) return;
    if (advancingRef.current) return;
    if (!opts?.silent) play("click");
    setIndex(next);
    indexRef.current = next;
    setError("");
    fadeArmedRef.current = false;
    const player = playerRef.current;
    if (player && readyRef.current) {
      advancingRef.current = true;
      try {
        await softMixToVideo(player, nextTrack.youtubeId, { quick });
        setPlaying(true);
      } catch {
        try {
          player.loadVideoById(nextTrack.youtubeId);
          player.playVideo();
          safeSetVolume(player, 100);
          setPlaying(true);
        } catch {
          pendingPlayIdRef.current = nextTrack.youtubeId;
          setError("Couldn’t switch track — try Play again.");
        }
      } finally {
        advancingRef.current = false;
        fadeArmedRef.current = false;
      }
    } else {
      pendingPlayIdRef.current = nextTrack.youtubeId;
    }
  }
  playTrackAtRef.current = playTrackAt;

  function selectTrack(next: number) {
    playTrackAt(tracks, next);
  }

  function addFromSearch(song: MixTrack) {
    setTracks((prev) => {
      const existing = prev.findIndex(
        (t) => t.id === song.id || t.youtubeId === song.youtubeId
      );
      if (existing >= 0) {
        window.setTimeout(() => playTrackAt(prev, existing), 0);
        return prev;
      }
      if (prev.length >= MAX_HOME_TRACKS) {
        setError("Playlist is full — remove some songs from the mixtape page.");
        return prev;
      }
      const next = [...prev, song];
      window.setTimeout(() => playTrackAt(next, next.length - 1), 0);
      return next;
    });
  }

  function seedMixtapeAndGo() {
    play("click");
    try {
      const loaded = loadMixtapeDraft() ?? EMPTY_MIXTAPE_DRAFT;
      const trackIds = loaded.trackIds.includes(track.id)
        ? loaded.trackIds
        : [...loaded.trackIds, track.id].slice(0, MAX_MIXTAPE_TRACKS);
      const customTracks = track.id.startsWith("yt:")
        ? [
            ...(loaded.customTracks ?? []).filter((t) => t.id !== track.id),
            track,
          ]
        : loaded.customTracks ?? [];
      saveMixtapeDraft({
        ...loaded,
        trackIds,
        customTracks,
        title: loaded.title || `${track.title} mix`,
      });
    } catch {
      /* ignore */
    }
  }

  function playMix() {
    play("click");
    const list = tracksRef.current;
    const current = list[indexRef.current] ?? list[0];
    if (!current) return;
    const player = playerRef.current;
    if (player && readyRef.current) {
      try {
        player.playVideo();
        setPlaying(true);
      } catch {
        playTrackAt(list, indexRef.current);
      }
    } else {
      pendingPlayIdRef.current = current.youtubeId;
      setError("");
    }
  }

  function stopMix() {
    const player = playerRef.current;
    play("click");
    try {
      player?.pauseVideo();
    } catch {
      /* ignore */
    }
    setPlaying(false);
  }

  return (
    <section
      className={cn(
        "mp3-shell overflow-hidden rounded-[16px] border-[3px] border-[#8a7a62] bg-gradient-to-b from-[#efe6d4] to-[#d8cdb6] sm:rounded-[22px]",
        "shadow-[inset_0_1px_0_rgba(255,255,255,0.65),4px_6px_0_rgba(61,47,34,0.18)] sm:shadow-[inset_0_1px_0_rgba(255,255,255,0.65),6px_8px_0_rgba(61,47,34,0.18)]",
        "dark:from-[#2a2218] dark:to-[#1c1610] dark:border-[#5c4a34]",
        className
      )}
    >
      <div className="flex items-center justify-between border-b border-[#b9a888]/70 px-2.5 py-1.5 sm:px-3 sm:py-2 dark:border-[#5c4a34]">
        <p className="font-pixel text-[8px] tracking-wide text-[#5c4a34] sm:text-[9px] dark:text-[#e6c98a]">
          LL-PLAYER LOVE
        </p>
        <p className="font-pixel text-[7px] text-[#8a7a62] sm:text-[8px]">
          {!ready ? "LOAD" : playing ? "STEREO" : "READY"}
        </p>
      </div>

      <div className="space-y-2.5 p-2.5 sm:space-y-3 sm:p-3">
        <div className="lcd-screen rounded-md border-2 border-[#3d2f22] bg-[#1a2e1a] px-2.5 py-2 text-[#8fef7a] shadow-[inset_0_0_18px_rgba(0,0,0,0.55)] sm:px-3 sm:py-3">
          <div className="flex items-start justify-between gap-2 sm:gap-3">
            <div className="min-w-0">
              <p className="font-pixel text-[7px] opacity-80 sm:text-[8px]">NOW PLAYING · LOVE MIX</p>
              <p className="mt-0.5 truncate font-pixel text-[9px] leading-relaxed sm:mt-1 sm:text-[10px]">
                {track.title}
              </p>
              <p className="mt-0.5 truncate font-pixel text-[7px] opacity-80 sm:mt-1 sm:text-[8px]">
                {track.artist}
                {track.year ? ` · ${track.year}` : ""}
              </p>
            </div>
            <motion.div
              animate={playing ? { rotate: 360 } : { rotate: 0 }}
              transition={
                playing
                  ? { repeat: Infinity, duration: 2.4, ease: "linear" }
                  : { duration: 0.2 }
              }
              className="mt-0.5 size-6 shrink-0 rounded-full border-2 border-[#8fef7a]/50 bg-[#0f1c0f] sm:size-8"
            />
          </div>

          <p className="mt-2 border-t border-[#8fef7a]/20 pt-1.5 font-pixel text-[6px] leading-relaxed text-[#8fef7a]/80 sm:mt-3 sm:pt-2 sm:text-[7px]">
            Search YouTube · play · send a mixtape
          </p>
        </div>

        <YouTubeSongSearch
          inputId="home-yt-search"
          selectedIds={tracks.map((t) => t.id)}
          full={tracks.length >= MAX_HOME_TRACKS}
          onAdd={addFromSearch}
          addLabel="play"
          selectedLabel="playing"
          fullLabel="full"
          className="rounded-lg border border-[#b9a888]/60 bg-white/35 p-2 dark:bg-black/20"
        />

        <div className="aspect-video overflow-hidden rounded-lg border-2 border-[#3d2f22] bg-black">
          <div ref={hostRef} className="h-full w-full" />
        </div>

        <div className="flex items-center justify-center gap-1.5 sm:gap-2">
          <button
            type="button"
            aria-label="Previous track"
            className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#8a7a62] bg-[#fff6df] text-xs text-[#5c4a34] sm:h-10 sm:w-10 sm:text-sm dark:bg-[#322a22] dark:text-[#e6c98a] disabled:opacity-50"
            onClick={() =>
              selectTrack((index - 1 + tracks.length) % tracks.length)
            }
            disabled={tracks.length < 2}
          >
            ⏮
          </button>
          <button
            type="button"
            aria-label="Play"
            className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#8a7a62] bg-[#f6d58a] text-sm text-[#3d2f22] sm:h-11 sm:w-11 sm:text-base disabled:opacity-50"
            onClick={playMix}
            disabled={playing && ready}
          >
            ▶
          </button>
          <button
            type="button"
            aria-label="Stop"
            className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#8a7a62] bg-[#fff6df] text-sm text-[#5c4a34] sm:h-11 sm:w-11 sm:text-base dark:bg-[#322a22] dark:text-[#e6c98a] disabled:opacity-50"
            onClick={stopMix}
            disabled={!playing}
          >
            ■
          </button>
          <button
            type="button"
            aria-label="Next track"
            className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-[#8a7a62] bg-[#fff6df] text-xs text-[#5c4a34] sm:h-10 sm:w-10 sm:text-sm dark:bg-[#322a22] dark:text-[#e6c98a] disabled:opacity-50"
            onClick={() => selectTrack((index + 1) % tracks.length)}
            disabled={tracks.length < 2}
          >
            ⏭
          </button>
        </div>

        <div className="text-center">
          <Link
            href="/mixtape"
            onClick={seedMixtapeAndGo}
            className="font-pixel text-[8px] text-[#5c4a34] underline decoration-[#8a7a62]/60 underline-offset-2 hover:text-[#8b5e34] dark:text-[#e6c98a]"
          >
            Send “{track.title}” as a mixtape →
          </Link>
        </div>

        {error ? (
          <p className="rounded-lg border border-rose-300 bg-rose-50 px-2 py-1.5 text-center text-xs text-rose-700">
            {error}
          </p>
        ) : null}

        <ul className="ll-song-scroll max-h-44 space-y-1 rounded-lg border border-[#b9a888]/60 bg-white/40 p-2 pr-1 dark:bg-black/20">
          {tracks.map((t, i) => (
            <li key={t.id}>
              <button
                type="button"
                onClick={() => selectTrack(i)}
                className={cn(
                  "flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left",
                  i === index
                    ? "bg-[#fff6df] text-[#8b5e34]"
                    : "text-[#5c4a34] hover:bg-white/60 dark:text-[#e6c98a] dark:hover:bg-white/10"
                )}
              >
                <span className="font-pixel text-[7px] opacity-70">{i + 1}</span>
                <span className="min-w-0 flex-1 truncate font-display text-xs">
                  {t.title}
                </span>
                <a
                  href={youtubeWatchUrl(t.youtubeId)}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="shrink-0 font-pixel text-[7px] underline opacity-70"
                >
                  YT
                </a>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
