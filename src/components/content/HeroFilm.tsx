"use client";

import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { cn } from "@/lib/utils";
import { SCENE_CARD, SCENE_CARD_HERO } from "./surface";

export type HeroFilmFiles = { film: string; poster: string; width: number; height: number };

/** Phones (below the `md` breakpoint, 768px) get their own, smaller film. */
const DESKTOP_QUERY = "(min-width: 768px)";
const MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const noSubscription = () => () => undefined;
const matches = (query: string) => () => window.matchMedia(query).matches;

/**
 * The platform film beside the Home heading, in the browser's own media
 * player: play and pause, a bar to move to any point, sound, and full screen
 * with its exit. It starts by itself without sound and loops; under reduced
 * motion it waits on its still until the visitor presses play. While the
 * sound is on the captions show on a strip of glass over the film; in full
 * screen, where only the film itself is shown, the browser draws them in the
 * site's type (the `::cue` rule below). One film is downloaded, the phone or
 * the desktop cut.
 */
export function HeroFilm({
  alt,
  desktop,
  phone,
  captions,
}: {
  alt: string;
  desktop: HeroFilmFiles;
  phone: HeroFilmFiles;
  /** A WebVTT file with the English captions. */
  captions: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isDesktop = useSyncExternalStore(noSubscription, matches(DESKTOP_QUERY), () => null);
  const reducedMotion = useSyncExternalStore(noSubscription, matches(MOTION_QUERY), () => null);
  const files = isDesktop === null ? null : isDesktop ? desktop : phone;
  const [cue, setCue] = useState("");

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const track = video.textTracks[0];
    let check: number | undefined;
    const fullScreen = () => document.fullscreenElement === video;
    const show = () => {
      // Our own strip cannot be drawn over a film in full screen, so there the browser draws the captions.
      if (track) track.mode = !video.muted && fullScreen() ? "showing" : "hidden";
      const active = track?.activeCues?.[0] as VTTCue | undefined;
      setCue(!video.muted && !fullScreen() ? (active?.text ?? "") : "");
    };
    const onVolume = () => {
      show();
      if (video.muted) return;
      // A browser that cannot put out sound stops a film whose sound is on. Found stopped a moment later, it carries on without sound.
      const wasPlaying = !video.paused;
      window.clearTimeout(check);
      check = window.setTimeout(() => {
        if (!wasPlaying || !video.paused || video.muted || video.ended) return;
        video.muted = true;
        void video.play().catch(() => undefined);
      }, 700);
    };
    show();
    video.addEventListener("volumechange", onVolume);
    track?.addEventListener("cuechange", show);
    document.addEventListener("fullscreenchange", show);
    return () => {
      video.removeEventListener("volumechange", onVolume);
      track?.removeEventListener("cuechange", show);
      document.removeEventListener("fullscreenchange", show);
      window.clearTimeout(check);
    };
  }, [files]);

  return (
    <div className={cn(SCENE_CARD, SCENE_CARD_HERO, "relative rounded-[10px] bg-surface-muted")}>
      {files ? (
        <video
          key={files.film}
          ref={videoRef}
          controls
          autoPlay={reducedMotion === false}
          muted
          loop
          playsInline
          preload={reducedMotion ? "none" : "auto"}
          poster={files.poster}
          width={files.width}
          height={files.height}
          aria-label={alt}
          className="block aspect-video h-auto w-full [&::cue]:bg-[rgba(36,37,43,.55)] [&::cue]:[font-family:ui-sans-serif,system-ui,sans-serif] [&::cue]:text-white"
        >
          <source src={files.film} type="video/mp4" />
          <track kind="captions" src={captions} srcLang="en" label="English" default />
        </video>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- static export, the still is pre-sized
        <img src={desktop.poster} alt="" width={desktop.width} height={desktop.height} className="block aspect-video h-auto w-full" />
      )}
      {cue && (
        // Above the player's own bar. A strip of the page's glass, a little darker, so the line reads on any scene.
        <p className="pointer-events-none absolute bottom-[18%] left-1/2 w-max max-w-[86%] -translate-x-1/2 rounded-[12px] bg-[color-mix(in_oklab,var(--ta-primary-dark)_16%,color-mix(in_oklab,var(--ta-primary-light)_72%,transparent))] px-3.5 py-1.5 text-center text-[12px] leading-[1.4] text-strong shadow-[var(--glass-bevel),var(--glass-shadow)] backdrop-blur-[14px] backdrop-saturate-150 md:text-[14px]">
          {cue}
        </p>
      )}
    </div>
  );
}
