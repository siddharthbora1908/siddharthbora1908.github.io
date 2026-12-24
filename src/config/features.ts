/**
 * Feature Flags — Toggle any visual effect or section cleanly from one place.
 * Change any boolean to false to disable that module without breaking the layout.
 */
export const PORTFOLIO_FEATURES = {
  enablePreloader: true,
  enableCustomCursor: true,
  enableVelocityMarquee: true,
  enableDualPortraitReveal: true,
  enableTacticalPitchBoard: true,
  enableInteractiveTerminal: true,
  enableCommandPalette: true,
} as const;
