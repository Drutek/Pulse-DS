import type { Meta, StoryObj } from "@storybook/web-components";
import "./primary-navigation-item";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-primary-navigation-item",
  title: "Navigation/Primary Navigation Item",
};

export default meta;

type Story = StoryObj;

export const Primary: Story = {
  render: () =>
    html`<pulse-primary-navigation-item
      text="Home"
      href="/"
      active
    ></pulse-primary-navigation-item>`,
};
