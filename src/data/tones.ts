import type { SceneKind } from './work';
// Background and caption colour of each scene
export const tones: Record<SceneKind, { bg: string; ink: string }> = {
  portal: { bg: '#12263f', ink: '#ffffff' },
  navigate: { bg: '#e9cdb9', ink: '#33190d' },
  kineo: { bg: '#1f4a40', ink: '#ffffff' },
  bulk: { bg: '#cdd9ec', ink: '#14233c' },
  errors: { bg: '#e3e0dc', ink: '#241f1b' },
  sync: { bg: '#cfe3d8', ink: '#12302a' },
  telemetry: { bg: '#2b1f4a', ink: '#ffffff' },
};
