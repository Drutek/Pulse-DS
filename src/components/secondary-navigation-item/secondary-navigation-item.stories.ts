import type { Meta, StoryObj } from "@storybook/web-components";
import "./secondary-navigation-item";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-secondary-navigation-item",
  title: "Navigation/Secondary Navigation Item",
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () =>
    html`<pulse-secondary-navigation-item
      text="Home"
      href="/"
      active
    ></pulse-secondary-navigation-item>`,
};
