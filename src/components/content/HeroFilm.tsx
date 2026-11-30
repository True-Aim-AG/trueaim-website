"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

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
 * motion it waits on its still until the visitor presses play. The captions
 * show while the sound is on. One film is downloaded, the phone or the
 * desktop cut.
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

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const track = video.textTracks[0];
    let check: number | undefined;
    const onVolume = () => {
      if (track) track.mode = video.muted ? "hidden" : "showing";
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
    if (track) track.mode = "hidden";
    video.addEventListener("volumechange", onVolume);
    return () => {
      video.removeEventListener("volumechange", onVolume);
      window.clearTimeout(check);
    };
  }, [files]);

  return (
    <div className={cn(SCENE_CARD, SCENE_CARD_HERO, "rounded-[10px] bg-surface-muted")}>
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
          className="block aspect-video h-auto w-full"
        >
          <source src={files.film} type="video/mp4" />
          <track kind="captions" src={captions} srcLang="en" label="English" default />
        </video>
      ) : (
        // eslint-disable-next-line @next/next/no-img-element -- static export, the still is pre-sized
        <img src={desktop.poster} alt="" width={desktop.width} height={desktop.height} className="block aspect-video h-auto w-full" />
      )}
    </div>
  );
}
