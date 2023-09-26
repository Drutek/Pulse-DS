// vite.config.js
export default {
  build: {
    outDir: 'dist',      // Output directory
    rollupOptions: {
      output: {
        entryFileNames: 'index.js'  // Specify the filename for the entry chunk
      }
    }
  }
}
