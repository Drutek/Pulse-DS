// Button.stories.ts

import type { Meta, StoryObj } from "@storybook/web-components";
import "./heading";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-heading",
};
export default meta;

type Story = StoryObj;

export const H1: Story = {
  render: () => html`<pulse-heading>Stay on top of things</pulse-heading>`,
};

export const H2: Story = {
  render: () =>
    html`<pulse-heading tagName="h2" size="xxl">Heading</pulse-heading>`,
};

export const H3: Story = {
  render: () =>
    html`<pulse-heading tagName="h3" size="xl">Heading</pulse-heading>`,
};

export const H4: Story = {
  render: () =>
    html`<pulse-heading tagName="h4" size="l">Heading</pulse-heading>`,
};

export const H5: Story = {
  render: () =>
    html`<pulse-heading tagName="h5" size="md">Heading</pulse-heading>`,
};

export const H6: Story = {
  render: () =>
    html`<pulse-heading tagName="h6" size="sm">Heading</pulse-heading>`,
};
