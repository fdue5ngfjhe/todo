import type { Config } from 'jest';

const config: Config = {
  testEnvironment: 'node',
  roots: ['<rootDir>/integration'],
  testMatch: ['**/*.int.test.ts'],
  setupFiles: ['<rootDir>/integration/setup.ts'],
  transform: {
    '^.+\\.ts$': ['ts-jest', { tsconfig: { types: ['jest', 'node'], esModuleInterop: true, strict: true } }],
  },
};

export default config;
