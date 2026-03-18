const { defineConfig } = require("cypress");

module.exports = defineConfig({
  allowCypressEnv: false,

  e2e: {
    baseUrl: 'http://coursera-web.dev.prunedge.net/admin',
    setupNodeEvents(on, config) {
      // implement node event listeners here
    },
  },
});
