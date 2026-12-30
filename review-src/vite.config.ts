import { configDefaults, defineConfig } from 'vitest/config'

// Built into ../review and loaded by ../index.html when Game Review opens. File names stay the
// same between builds: ../sw.js lists them and its VERSION decides when phones fetch them again.
export default defineConfig({
  base: './',
  build: {
    outDir: '../review',
    emptyOutDir: false,
    lib: { entry: 'src/app/main.ts', formats: ['es'], fileName: () => 'review.js' },
    rollupOptions: { output: { chunkFileNames: '[name].js' } },
  },
  test: { environment: 'node', exclude: [...configDefaults.exclude, 'e2e/**'] },
})
