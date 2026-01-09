import { defineConfig } from 'tsup';

export default defineConfig({
  entry: [
    'src/index.ts',
    'src/jsx-runtime.ts'
  ],
  format: ['esm', 'cjs'],
  dts: true,
  splitting: false,
  sourcemap: true,
  clean: true,
  treeshake: true,
  external: ['@strato-css/core', 'react', 'react-dom'],
  target: 'es2020',
  formatEsbuild: name => {
    // Keep jsx: react for ESM format
    return name;
  }
});
