import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // @mui/icons-material has thousands of files; cap concurrent file
    // operations so the build doesn't exhaust the OS file-descriptor limit
    // (otherwise rollup fails with EMFILE / spurious "failed to resolve").
    rollupOptions: {
      maxParallelFileOps: 1,
    },
  },
})
