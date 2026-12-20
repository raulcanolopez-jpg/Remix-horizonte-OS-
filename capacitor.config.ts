import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'com.raulcanolopez.horizonteos',
  appName: 'Horizonte OS',
  webDir: 'dist',
  android: {
    allowMixedContent: false,
  },
};

export default config;
