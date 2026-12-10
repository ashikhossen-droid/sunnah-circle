export default {
  worker: {
    name: 'sunnah-circle-api',
    compatibilityDate: '2026-12-10',
    compatibilityFlags: ['nodejs_compat'],
    entrypoint: './src/index.js',
    assets: {
      notFoundHandling: 'none',
      runWorkerFirst: ['/api/*', '/']
    },
    observability: {
      enabled: true,
      logs: { enabled: true },
      traces: { enabled: true }
    },
    env: {
      DB: {
        type: 'd1',
        id: '663fe97b-1179-457d-a49d-8c35533e99b1',
        name: 'sunnah-circle-db'
      },
      ASSETS: {
        type: 'assets'
      },
      JWT_SECRET: {
        type: 'secret'
      }
    }
  }
};
