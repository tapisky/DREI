const { config } = require('./wdio.shared.conf');

//
// ============
// Specs
// ============
config.specs = [
    './test/specs/**/*.js'
];

//
// ============
// Capabilities
// ============
// For all capabilities please check
// http://appium.io/docs/en/writing-running-appium/caps/#general-capabilities
config.capabilities = [{
    // maxInstances can get overwritten per capability. So if you have an in-house Selenium
    // grid with only 5 firefox instances available you can make sure that not more than
    // 5 instances get started at a time.
    maxInstances: 5,
    //
    browserName: 'chrome',
    acceptInsecureCerts: true,
    // If outputDir is provided WebdriverIO can capture driver session logs
    // it is possible to configure a log collector for fetching remote driver logs
    // outputDir: './logs',
    // If a logDirectory is provided WebdriverIO will automatically capture driver session logs
    // it is possible to configure a log collector for fetching remote driver logs.
    // It is not advisable to use this capability if you are running tests on a large scale
    // as it will significantly slow down your tests
    // logDirectory: './logs'
}];

//
// ============
// Test runner services
// ============
// Services take over a specific job you don't want to take care of. They enhance
// your test setup with almost no effort. Unlike plugins, they don't add new
// commands. Instead, they hook themselves up into the test process.
config.services = [];

exports.config = config;