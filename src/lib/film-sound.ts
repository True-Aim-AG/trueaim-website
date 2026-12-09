/**
 * A browser that cannot put out sound stops a film a moment after its sound
 * is switched on. The film then carries on without sound. It must not do so
 * when the visitor stopped the film: a pause the visitor asked for stays.
 *
 * The two are told apart by what the visitor did. Switching the sound on is
 * one act; a pause that follows with no further press or key came from the
 * browser, and a pause after another press or key came from the visitor.
 */
export function shouldCarryOnMuted(state: {
  /** The film was playing when its sound was switched on. */
  wasPlaying: boolean;
  paused: boolean;
  muted: boolean;
  ended: boolean;
  /** The visitor pressed or keyed something on the player after switching the sound on. */
  actedSinceSoundOn: boolean;
}): boolean {
  return state.wasPlaying && state.paused && !state.muted && !state.ended && !state.actedSinceSoundOn;
}
