const path = require("node:path");

module.exports = {
  default: {
    requireModule: ['ts-node/register', 'tsconfig-paths/register'],
    require: ['tests/**/*.ts'],
    paths: ['tests/db/features/*.feature'],
    format: ['progress', 'allure-cucumberjs/reporter'],
    formatOptions: { resultsDir: 'allure-results'},
    timeout: 60000
  }
};