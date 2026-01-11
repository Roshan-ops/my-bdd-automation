// const { defineConfig } = require("cypress");

// module.exports = defineConfig({
//   e2e: {
//     setupNodeEvents(on, config) {
//       // implement node event listeners here
//     },
//   },
// });

// import { defineConfig } from "cypress";
// import createBundler from "@bahmutov/cypress-esbuild-preprocessor";
// import { addCucumberPreprocessorPlugin } from "@badeball/cypress-cucumber-preprocessor";
// import { createEsbuildPlugin } from "@badeball/cypress-cucumber-preprocessor/esbuild";
// import dotenv from "dotenv";

// dotenv.config();

// export default defineConfig({
//   e2e: {
//     baseUrl: 'http://54.179.127.61:86/',  // Your app's base URL
//     specPattern: "**/*.feature",  // Gherkin feature files
//     setupNodeEvents(on, config) {
//       // Initialize Cucumber preprocessor plugin
//       addCucumberPreprocessorPlugin(on, config); // Removed 'await' as it is not needed

//       on(
//         "file:preprocessor",
//         createBundler({
//           plugins: [createEsbuildPlugin(config)], // Esbuild bundler setup for .feature files
//         })
//       );

//       // Load environment variables from .env file
//       config.env.HR_EMAIL = process.env.HR_EMAIL;
//       config.env.HR_PASSWORD = process.env.HR_PASSWORD;

//       return config;
//     },
//   },
// });


import { defineConfig } from "cypress";
import createBundler from "@bahmutov/cypress-esbuild-preprocessor";
import { addCucumberPreprocessorPlugin } from "@badeball/cypress-cucumber-preprocessor";
import { createEsbuildPlugin } from "@badeball/cypress-cucumber-preprocessor/esbuild";
import dotenv from "dotenv";

dotenv.config();

export default defineConfig({
  e2e: {
    baseUrl: 'http://54.179.127.61:86/',
    specPattern: "**/*.feature",
    async setupNodeEvents(on, config) {
      try {
        // Initialize Cucumber preprocessor plugin
        await addCucumberPreprocessorPlugin(on, config);

        on(
          "file:preprocessor",
          createBundler({
            plugins: [createEsbuildPlugin(config)],
          })
        );

        // Load environment variables
        config.env.HR_EMAIL = process.env.HR_EMAIL;
        config.env.HR_PASSWORD = process.env.HR_PASSWORD;

        return config;
      } catch (error) {
        console.error("Error in setupNodeEvents:", error);
        throw error; // rethrow to stop Cypress from continuing
      }
    },
  },
});
