const { defineConfig } = require("cypress");
const createBundler = require("@bahmutov/cypress-esbuild-preprocessor");
const addCucumberPreprocessorPlugin =
  require("@badeball/cypress-cucumber-preprocessor").addCucumberPreprocessorPlugin;

module.exports = defineConfig({
  e2e: {
    watchForFileChanges: false,
    baseUrl: "http://localhost/orangehrm",
    specPattern: "cypress/e2e/features/**/*.feature",
    setupNodeEvents(on, config) {
      addCucumberPreprocessorPlugin(on, config);
      on(
        "file:preprocessor",
        createBundler({
          plugins: [
            require("@badeball/cypress-cucumber-preprocessor/esbuild").default(
              config
            ),
          ],
        })
      );
      return config;
    },
  },
});
