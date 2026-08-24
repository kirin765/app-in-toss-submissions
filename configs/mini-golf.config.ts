import { defineConfig } from '@apps-in-toss/web-framework/config'

export default defineConfig({
  appName: 'mini-golf-putt',
  brand: { primaryColor: '#3FA04B' },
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