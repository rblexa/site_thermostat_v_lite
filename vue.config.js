const { defineConfig } = require('@vue/cli-service')
module.exports = defineConfig({
  publicPath: '/site_thermostat_v_lite/',
  transpileDependencies: [
    'vuetify'
  ]
})
