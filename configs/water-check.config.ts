import { defineConfig } from '@apps-in-toss/web-framework/config'

export default defineConfig({
  appName: 'water-check',
  brand: { primaryColor: '#00AFFF' },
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