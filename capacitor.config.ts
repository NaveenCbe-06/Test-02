import type { CapacitorConfig } from '@capacitor/cli';

const config: CapacitorConfig = {
  appId: 'app.craftora.learners',
  appName: 'Craftora',
  webDir: 'dist',
  backgroundColor: '#FAF5EE',
  server: {
    androidScheme: 'https',
  },
};

export default config;
