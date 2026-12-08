const { defineConfig } = require("cypress");

module.exports = defineConfig({
  projectId: "xrjvjw",
  e2e: {
    baseUrl: "http://qamid.tmweb.ru",
    specPattern: "cypress/e2e/**/*.cy.{js,jsx,ts,tsx}",
    video: true,
    screenshotOnRunFailure: true,
  },
});
