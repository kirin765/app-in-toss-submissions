import { defineConfig } from '@apps-in-toss/web-framework/config'

export default defineConfig({
  appName: 'hold-seconds',
  brand: { primaryColor: '#2E9BFF' },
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