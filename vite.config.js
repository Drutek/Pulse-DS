export default {
  build: {
    lib: {
      entry: "src/components/index.ts",
      name: "Pulse",
    },
    rollupOptions: {
      external: [/^lit/],

      // additional rollup options
    },
  },
};
