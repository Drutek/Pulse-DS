export default {
  build: {
    lib: {
      entry: 'src/components/index.ts',
      name: 'Pulse'
    },
    rollupOptions: {
      external: ['lit', 'lit/decorators.js', 'lit/directives/class-map.js'],
      output: {
        globals: {
          lit: 'Lit',
          'lit/decorators.js': 'litDecorators',
          'lit/directives/class-map.js': 'litDirectivesClassMap'
        }
      }

      // additional rollup options
    }
  }
}
