export default {
  build: {
    lib: {
      entry: 'src/components/index.ts',
      name: 'Pulse'
    },
    rollupOptions: {
      external: ['lit', 'lit/decorators.js', 'lit/directives/class-map.js', 'lit-html', "lit/directives/if-defined.js", "lit/directives/unsafe-html.js"],
      output: {
        globals: {
          lit: 'Lit',
          'lit/decorators.js': 'litDecorators',
          'lit/directives/class-map.js': 'litDirectivesClassMap',
          'lit-html': 'litHtml',
          "lit/directives/if-defined.js": "litDirectivesIfDefined"        }
      }

      // additional rollup options
    }
  }
}
