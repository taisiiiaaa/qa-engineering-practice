export const config = {
  runner: "local",

  specs: ["../gherkin-scenarios/features/**/*.feature"],

  maxInstances: 4,

  capabilities: [
    {
      browserName: "chrome",
      "goog:chromeOptions": { args: ["--start-maximized"] },
    },
  ],

  logLevel: "error",

  bail: 0,

  baseUrl: "https://practicesoftwaretesting.com/",

  waitforTimeout: 10000,

  connectionRetryTimeout: 120000,

  connectionRetryCount: 3,

  framework: "cucumber",

  cucumberOpts: {
    import: ["./test/step-definitions/**/*.js"],

    timeout: 60000,

    backtrace: true,

    strict: true,

    failFast: false,

    ignoreUndefinedDefinitions: true,
  },

  reporters: ["spec", ["allure", { outputDir: "allure-results" }]],

  afterStep: async function (step, scenario, result) {
    if (!result.passed) {
      const screenshot = await browser.takeScreenshot()
    }
  },
}
