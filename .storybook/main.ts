import type { StorybookConfig } from "@storybook/web-components-vite";

const config: StorybookConfig = {
  stories: [
    "../src/**/*.mdx",
    "../src/**/*.stories.@(js|jsx|mjs|ts|tsx)",
    "./recipes/**/*.stories.@(js|jsx|mjs|ts|tsx)",
  ],
  addons: [
    "@storybook/addon-links",
    "@storybook/addon-essentials",
    "@storybook/addon-interactions",
    "@storybook/addon-a11y",
  ],
  features: {
    interactionsDebugger: true,
  },
  framework: {
    name: "@storybook/web-components-vite",
    options: {},
  },
  layout: "fullscreen",
  docs: {
    autodocs: "tag",
  },
};
export default config;
