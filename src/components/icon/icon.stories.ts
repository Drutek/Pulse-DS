import type { Meta, StoryObj } from "@storybook/web-components";
import "./icon";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-icon",
  title: "Decoration/Icon",
};

export default meta;

type Story = StoryObj;

export const Medium: Story = {
  render: () =>
    html`<pulse-icon icon="search"></pulse-icon
      ><pulse-icon icon="home"></pulse-icon
      ><pulse-icon icon="settings"></pulse-icon>`,
};

export const Small: Story = {
  render: () =>
    html`<pulse-icon size="small" icon="search"></pulse-icon
      ><pulse-icon size="small" icon="home"></pulse-icon
      ><pulse-icon size="small" icon="settings"></pulse-icon>`,
};

export const Large: Story = {
  render: () =>
    html`<pulse-icon size="large" icon="search"></pulse-icon
      ><pulse-icon size="large" icon="home"></pulse-icon
      ><pulse-icon size="large" icon="settings"></pulse-icon>`,
};
