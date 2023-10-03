import type { Meta, StoryObj } from "@storybook/web-components";
import userEvent from "@testing-library/user-event";
import { expect } from "@storybook/jest";
import "./site-header";
import "../logo/logo";
import "../primary-navigation/primary-navigation";
import "../primary-navigation-item/primary-navigation-item";
import "../button/button";
import "../button-group/button-group";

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
      <pulse-button-group slot="utility-navigation">
        <pulse-button
          variant="primary"
          href="/sign-up"
          text="Sign Up"
        ></pulse-button
        ><pulse-button
          variant="secondary"
          text="Sign In"
          href="/sign-in"
        ></pulse-button> </pulse-button-group
    ></pulse-site-header>`,
};

Primary.play = async ({ canvasElement }) => {
  const siteHeader = canvasElement.querySelector("pulse-site-header")!;
  const hamburgerButton = siteHeader.shadowRoot?.querySelector(
    ".pulse-c-site-header__hamburger-trigger",
  ) as HTMLButtonElement | null;

  await userEvent.click(hamburgerButton!);

  expect(siteHeader.open).toBeTruthy();
  expect(hamburgerButton?.getAttribute("aria-expanded")).toBe("true");

  await userEvent.click(hamburgerButton!);

  expect(siteHeader.open).toBeFalsy();
  expect(hamburgerButton?.getAttribute("aria-expanded")).toBe("false");
};
