import { vi } from 'vitest';

// Mock CSS modules
vi.mock('*.css', () => ({}));
vi.mock('*.scss', () => ({}));
vi.mock('*.sass', () => ({}));

// Mock environment variables
global.process = {
  ...process.env,
  env: {
    NODE_ENV: 'test'
  }
} as any;
