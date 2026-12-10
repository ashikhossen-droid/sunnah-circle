export default {
  worker: {
    name: 'sunnah-circle-admin',
    compatibilityDate: '2026-12-10',
    assets: {
      notFoundHandling: 'single-page-application'
    },
    observability: {
      enabled: true,
      traces: {
        enabled: true
      }
    }
  }
};
