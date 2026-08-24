import { defineConfig } from '@apps-in-toss/web-framework/config'

export default defineConfig({
  appName: 'spin-clock',
  brand: { primaryColor: '#00B8A9' },
  permissions: [],
  webView: {
    bounces: false,
    pullToRefreshEnabled: false,
    overScrollMode: 'never',
    allowsBackForwardNavigationGestures: false,
    allowsInlineMediaPlayback: true,
  },
  webBundleDir: 'dist',
})