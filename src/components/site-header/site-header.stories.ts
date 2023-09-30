import type { Meta, StoryObj } from "@storybook/web-components";
import "./site-header";
import "../logo/logo";
import "../primary-navigation/primary-navigation";
import "../primary-navigation-item/primary-navigation-item";
import "../button/button";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-site-header",
  title: "Global/Site Header",
};

export default meta;

type Story = StoryObj;

export const Primary: Story = {
  render: () =>
    html`<pulse-site-header variant="primary"
      ><pulse-logo slot="logo"></pulse-logo
      ><pulse-primary-navigation slot="navigation">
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
      </pulse-primary-navigation>
      <div
        style="display: flex; gap: 2rem"
        class="btn-group-placeholder"
        slot="utility-navigation"
      >
        <pulse-button
          slot="utility-navigation"
          variant="primary"
          href="/sign-up"
          text="Sign Up"
        ></pulse-button
        ><pulse-button
          variant="secondary"
          text="Sign In"
          href="/sign-in"
          slot="utility-navigation"
        ></pulse-button></div
    ></pulse-site-header>`,
};
