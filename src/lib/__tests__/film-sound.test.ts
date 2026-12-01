import { describe, expect, it } from "vitest";
import { shouldCarryOnMuted } from "../film-sound";

const stoppedBySoundOn = { wasPlaying: true, paused: true, muted: false, ended: false, actedSinceSoundOn: false };

describe("the film's sound fallback", () => {
  it("carries on without sound when the browser stopped the film as its sound came on", () => {
    expect(shouldCarryOnMuted(stoppedBySoundOn)).toBe(true);
  });

  it("leaves a pause the visitor asked for: a press or key after the sound came on", () => {
    expect(shouldCarryOnMuted({ ...stoppedBySoundOn, actedSinceSoundOn: true })).toBe(false);
  });

  it("does nothing while the film still plays with sound", () => {
    expect(shouldCarryOnMuted({ ...stoppedBySoundOn, paused: false })).toBe(false);
  });

  it("does not start a film that was already stopped when its sound came on", () => {
    expect(shouldCarryOnMuted({ ...stoppedBySoundOn, wasPlaying: false })).toBe(false);
  });

  it("does nothing once the sound is off again, or at the film's end", () => {
    expect(shouldCarryOnMuted({ ...stoppedBySoundOn, muted: true })).toBe(false);
    expect(shouldCarryOnMuted({ ...stoppedBySoundOn, ended: true })).toBe(false);
  });
});
