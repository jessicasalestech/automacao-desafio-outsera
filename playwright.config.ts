import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig } from 'playwright-bdd';
import { config } from './src/config';

// Os cenários em Gherkin viram testes do Playwright antes da execução
// (o script test:e2e roda o bddgen antes).
const pastaE2E = defineBddConfig({
  features: 'tests/e2e/features/**/*.feature',
  steps: ['tests/e2e/steps/**/*.ts', 'tests/e2e/fixtures.ts'],
  outputDir: '.features-gen',
  language: 'pt',
  missingSteps: 'fail-on-gen',
});

export default defineConfig({
  timeout: 60_000,
  expect: { timeout: 10_000 },
  // Os sites são demos públicas e às vezes oscilam. Retry só no CI,
  // para que rodando local eu veja sempre o resultado da primeira tentativa.
  retries: process.env.CI ? 2 : 0,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports/html', open: 'never' }],
    ['json', { outputFile: 'reports/results.json' }],
    ['junit', { outputFile: 'reports/junit.xml' }],
  ],
  use: {
    testIdAttribute: 'data-test',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
  },
  projects: [
    {
      name: 'api',
      testDir: './tests/api',
      fullyParallel: true,
      use: {
        baseURL: config.apiUrl,
        extraHTTPHeaders: { Accept: 'application/json' },
        actionTimeout: 20_000,
      },
    },
    {
      name: 'e2e',
      testDir: pastaE2E,
      timeout: 120_000,
      // A conta da demo é compartilhada e o carrinho fica no servidor,
      // então rodo um cenário por vez.
      fullyParallel: false,
      workers: 1,
      use: {
        ...devices['Desktop Chrome'],
        baseURL: config.baseUrl,
      },
    },
  ],
});
