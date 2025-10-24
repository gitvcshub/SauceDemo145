// @ts-check
import { defineConfig, devices } from '@playwright/test';
const path = require('path')
const { computeRunFolder, ensureSubdirs } = require('./utils/path_tools')

// Diretórios onde ficam os artefatos
const ARTIFACTS_ROOT = path.join(__dirname, 'artifacts') // nome pasta raiz

const runDir = computeRunFolder(ARTIFACTS_ROOT)

const { resultsDir, screenShotsDir } = ensureSubdirs(runDir)


// Expõe caminhos de diretórios como variaveis de ambiente
process.env.RUN_DIR         = runDir

process.env.SCREENSHOTS_DIR = screenShotsDir



/**
 * Read environment variables from file.
 * https://github.com/motdotla/dotenv
 */
// import dotenv from 'dotenv';
// import path from 'path';
// dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * @see https://playwright.dev/docs/test-configuration
 */

export default defineConfig({
  testDir: './tests',
  timeout: 30000,      // 30_000 = 30 segundos
  /* Run tests in files in parallel */
  fullyParallel: true,
  outputDir: resultsDir,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? 1 : undefined,
  /* Reporter to use. See https://playwright.dev/docs/test-reporters */
  reporter: 'html',
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    // baseURL: 'http://localhost:3000',

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    baseURL: 'https://www.saucedemo.com',
    headless: false, // false - exibe o browser e true oculta
    // Politicas globais de artefatos automaticos
    screenshot: 'only-on-failure',   // apenas quando der erro
    video:      'retain-on-failure', // salva o vídeo, se houver erro
    trace:      'retain-on-failure', // salva o trace, se houver erro
    // outros tipos de timeout
    actionTimeout: 15000, // timeout se nada estiver acontecendo em 15s
    navigationTimeout: 20000, // timeout se parar o navegador
     launchOptions: {
        slowMo: 0    // espere 1 segundo entre cada ação
    }
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

    /* Test against mobile viewports. */
    // {
    //   name: 'Mobile Chrome',
    //   use: { ...devices['Pixel 5'] },
    // },
    // {
    //   name: 'Mobile Safari',
    //   use: { ...devices['iPhone 12'] },
    // },

    /* Test against branded browsers. */
    // {
    //   name: 'Microsoft Edge',
    //   use: { ...devices['Desktop Edge'], channel: 'msedge' },
    // },
    // {
    //   name: 'Google Chrome',
    //   use: { ...devices['Desktop Chrome'], channel: 'chrome' },
    // },
  ],

  /* Run your local dev server before starting the tests */
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});

