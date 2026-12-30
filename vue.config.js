const { defineConfig } = require('@vue/cli-service')
const apiTarget = process.env.VUE_APP_API_TARGET || 'http://127.0.0.1:1882'
module.exports = defineConfig({
  transpileDependencies: true,
  devServer: {
    port: 8080,
    proxy: {
      '/health': { target: apiTarget },
      '/livez': { target: apiTarget },
      '/readyz': { target: apiTarget },
      '/metrics': { target: apiTarget },
      '/search': { target: apiTarget },
      '/api': { target: apiTarget },
      '/ai': { target: apiTarget },
      '/ingest': { target: apiTarget },
      '/knowledge': { target: apiTarget },
      '/build': { target: apiTarget },
      '/v1': { target: apiTarget }
    }
  }
})
