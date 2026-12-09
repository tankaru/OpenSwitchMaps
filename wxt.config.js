import { defineConfig } from 'wxt';

// See https://wxt.dev/api/config.html
export default defineConfig({
  srcDir: 'src',
  outDir: 'dist',
  publicDir: 'src/public',
  modules: ['@wxt-dev/module-vue'],
  // Build Manifest V3 for every browser (Firefox included).
  manifestVersion: 3,
  manifest: ({ browser }) => ({
    name: 'OpenSwitchMaps',
    description: 'Switch map services, and some useful links for OpenStreetMap contributors',
    homepage_url: 'https://github.com/tankaru/OpenSwitchMaps',
    // "tabs" is needed to read the URL of the current tab.
    // "activeTab" is no longer needed because no script is injected into pages.
    permissions: ['tabs', 'storage'],
    icons: { 128: 'icon128.png' },
    action: {
      default_icon: { 128: 'icon128.png' },
    },
    ...(browser === 'firefox' && {
      browser_specific_settings: {
        gecko: {
          id: 'OpenSwitchMap@tankaru',
          strict_min_version: '109.0',
        },
      },
    }),
  }),
});
