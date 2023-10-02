import type { Meta, StoryObj } from "@storybook/web-components";
import "./primary-navigation";
import "../primary-navigation-item/primary-navigation-item";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-primary-navigation",
  title: "Navigation/Primary Navigation",
};

export default meta;

type Story = StoryObj;

export const Primary: Story = {
  render: () =>
    html`<pulse-primary-navigation>
      <pulse-primary-navigation-item
        text="Home"
        href="/"
        active
      ></pulse-primary-navigation-item>
      <pulse-primary-navigation-item
        text="About"
        href="/about"
      ></pulse-primary-navigation-item>
      <pulse-primary-navigation-item
        text="Contact"
        href="/contact"
      ></pulse-primary-navigation-item>
    </pulse-primary-navigation>`,
};
