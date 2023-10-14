import type { Meta, StoryObj } from "@storybook/web-components";
import "./secondary-navigation";
import "../secondary-navigation-item/secondary-navigation-item";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-secondary-navigation",
  title: "Navigation/Secondary Navigation",
};

export default meta;

type Story = StoryObj;

export const Secondary: Story = {
  render: () =>
    html`<pulse-secondary-navigation>
      <pulse-secondary-navigation-item
        text="Home"
        href="/"
        active
      ></pulse-secondary-navigation-item>
      <pulse-secondary-navigation-item
        text="About"
        href="/about"
      ></pulse-secondary-navigation-item>
      <pulse-secondary-navigation-item
        text="Contact"
        href="/contact"
      ></pulse-secondary-navigation-item>
    </pulse-secondary-navigation>`,
};
