"use client";

import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";

import { ButtonLink } from "@/components/brand/Button";
import { cn } from "@/lib/utils";
import { Summary } from "./Summary";

export type VideoHeroLabels = {
  alt: string;
  play: string;
  pause: string;
  soundOn: string;
  soundOff: string;
};

export type VideoHeroFiles = { film: string; poster: string; width: number; height: number };

/** Large screens (the `lg` breakpoint, 1024px) carry the copy over the film; below it the copy stands under the film. */
const DESKTOP_QUERY = "(min-width: 1024px)";
const MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const noSubscription = () => () => undefined;
const matches = (query: string) => () => window.matchMedia(query).matches;

const CONTROL =
  "flex h-10 w-10 items-center justify-center rounded-pill bg-card/85 text-body shadow-[0_0_0_1px_rgba(44,43,42,.12)] transition-colors duration-150 ease-brand hover:bg-accent-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus";

/**
 * The Home hero: the platform film at the back, the H1 and its summary over
 * its lower left. The film starts muted and loops. It is shown whole, never
 * cropped, and its edges fade into the page ground. With the sound on the
 * copy steps aside and the captions show. Under reduced motion only a still shows until the visitor
 * presses play. One film is downloaded, the phone or the desktop cut.
 */
export function VideoHero({
  title,
  summary,
  button,
  labels,
  desktop,
  phone,
  captions,
}: {
  title: string;
  summary: string;
  button: { label: string; href: string };
  labels: VideoHeroLabels;
  desktop: VideoHeroFiles;
  phone: VideoHeroFiles;
  /** A WebVTT file; its cues are drawn by this component, not by the browser. */
  captions: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const isDesktop = useSyncExternalStore(noSubscription, matches(DESKTOP_QUERY), () => null);
  const reducedMotion = useSyncExternalStore(noSubscription, matches(MOTION_QUERY), () => null);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [muted, setMuted] = useState(true);
  const [cue, setCue] = useState("");

  const files = isDesktop === null ? null : isDesktop ? desktop : phone;
  const showFilm = files !== null && (reducedMotion === false || started);
  const copyAside = isDesktop === true && !muted;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const sync = () => setPlaying(!video.paused);
    video.addEventListener("play", sync);
    video.addEventListener("pause", sync);
    const frame = requestAnimationFrame(sync);
    const track = video.textTracks[0];
    const onCue = () => {
      const active = track?.activeCues?.[0] as VTTCue | undefined;
      setCue(active?.text ?? "");
    };
    if (track) {
      track.mode = "hidden";
      track.addEventListener("cuechange", onCue);
    }
    return () => {
      video.removeEventListener("play", sync);
      video.removeEventListener("pause", sync);
      cancelAnimationFrame(frame);
      track?.removeEventListener("cuechange", onCue);
    };
  }, [showFilm, files]);

  /**
   * A browser that cannot put out sound stops a film with its sound on, again
   * after every press of play. So where the film should be playing with sound
   * and is found stopped a moment later, it carries on without sound.
   */
  const keepPlaying = (video: HTMLVideoElement) => {
    window.setTimeout(() => {
      if (!video.paused || video.muted) return;
      video.muted = true;
      setMuted(true);
      void video.play().catch(() => undefined);
    }, 700);
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return setStarted(true);
    if (video.paused) {
      void video.play().catch(() => undefined);
      keepPlaying(video);
    } else video.pause();
  };

  const toggleSound = () => {
    const video = videoRef.current;
    if (!video) return;
    const next = !video.muted;
    const wasPlaying = !video.paused;
    video.muted = next;
    setMuted(next);
    if (!next && wasPlaying) keepPlaying(video);
  };

  return (
    <section className="relative overflow-hidden bg-page-tint">
      <div className="relative lg:h-[clamp(560px,calc(100svh-76px),56.25vw)]">
        <div role="img" aria-label={labels.alt} className="relative flex aspect-video justify-center lg:absolute lg:inset-0 lg:aspect-auto">
          {/* The film's own box, never wider than the film: its four edges fade into the page ground. */}
          <div className="aspect-video h-full max-w-full [mask-composite:intersect] [mask-image:linear-gradient(180deg,transparent_0%,#000_14%,#000_76%,transparent_100%),linear-gradient(90deg,transparent_0%,#000_10%,#000_90%,transparent_100%)]">
            {showFilm ? (
              <video
                key={files.film}
                ref={videoRef}
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                width={files.width}
                height={files.height}
                className="block h-full w-full object-contain"
              >
                <source src={files.film} type="video/mp4" />
                <track kind="captions" src={captions} srcLang="en" label="English" default />
              </video>
            ) : (
              reducedMotion && (
                // eslint-disable-next-line @next/next/no-img-element -- static export, the still is pre-sized
                <img src={files?.poster} alt="" width={files?.width} height={files?.height} className="block h-full w-full object-contain" />
              )
            )}
          </div>
        </div>

        {!muted && cue && (
          <p className="glass absolute bottom-3 left-1/2 max-w-[calc(100%-132px)] -translate-x-1/2 rounded-[14px] px-4 py-2 text-center text-[13px] leading-[1.45] text-strong lg:bottom-8 lg:max-w-[640px] lg:px-5 lg:py-2.5 lg:text-[16px]">
            {cue}
          </p>
        )}

        <div className="absolute right-3 top-[calc(100vw*9/16-52px)] z-10 flex gap-2 lg:bottom-8 lg:right-8 lg:top-auto">
          {showFilm && (
            <button type="button" onClick={toggleSound} aria-label={muted ? labels.soundOn : labels.soundOff} aria-pressed={!muted} className={CONTROL}>
              {muted ? <VolumeX aria-hidden size={16} /> : <Volume2 aria-hidden size={16} />}
            </button>
          )}
          <button type="button" onClick={togglePlay} aria-label={playing ? labels.pause : labels.play} className={CONTROL}>
            {playing ? <Pause aria-hidden size={16} /> : <Play aria-hidden size={16} />}
          </button>
        </div>

        <div
          inert={copyAside}
          className={cn(
            "relative px-6 pb-4 pt-10 transition-opacity duration-500 ease-brand lg:absolute lg:inset-x-0 lg:bottom-0 lg:pb-16 lg:pt-0",
            copyAside && "opacity-0",
          )}
        >
          <div className="mx-auto max-w-7xl">
            <div className="relative isolate max-w-[620px]">
              {/* A soft patch in the colour of the page ground, behind the copy only; it fades to nothing on every side. */}
              <div
                aria-hidden
                className="pointer-events-none absolute -inset-x-28 -inset-y-20 -z-10 hidden bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--ground-1)_78%,transparent)_0%,color-mix(in_oklab,var(--ground-1)_66%,transparent)_55%,color-mix(in_oklab,var(--ground-1)_0%,transparent)_100%)] lg:block"
              />
              <h1 className="whitespace-pre-line font-display text-[34px] font-bold leading-[1.15] text-strong text-balance sm:text-[40px] lg:text-[46px] lg:leading-[1.1]">
                {title}
              </h1>
              <div className="mt-6">
                <Summary>{summary}</Summary>
              </div>
              <div className="mt-10 flex flex-col gap-3.5 sm:flex-row sm:flex-wrap">
                <ButtonLink href={button.href} variant="primary" size="lg">
                  {button.label}
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
