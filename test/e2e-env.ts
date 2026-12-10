import { existsSync, readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';

/**
 * Imported first by every e2e spec, before the app reads its configuration.
 * The suites run against a dedicated database (<DB_NAME>_e2e, or E2E_DB_NAME) that they wipe:
 * the development data is never touched.
 */
// Jest gives each test file its own process.env: process.loadEnvFile() would fill the real one
if (existsSync('.env')) {
  process.env = { ...parseEnv(readFileSync('.env', 'utf8')), ...process.env };
}
process.env.DB_NAME =
  process.env.E2E_DB_NAME ?? `${process.env.DB_NAME ?? 'slopbattle'}_e2e`;
// the suites drop every table: refuse anything that does not look like a throwaway database
if (!process.env.DB_NAME.endsWith('_e2e')) {
  throw new Error(`E2E_DB_NAME must end with _e2e, got ${process.env.DB_NAME}`);
}
