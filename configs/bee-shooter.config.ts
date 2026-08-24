import { defineConfig } from '@apps-in-toss/web-framework/config'

export default defineConfig({
  appName: 'bee-shooter',
  brand: { primaryColor: '#FFB300' },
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