import type { Meta, StoryObj } from "@storybook/web-components";
import "./dropdown-button";
import "../dropdown-button-item/dropdown-button-item";
import "../icon/icon";
import userEvent from "@testing-library/user-event";
import { expect } from "@storybook/jest";

import { html } from "lit";
import { PulseDropdownButton } from "./dropdown-button";

const meta: Meta = {
  component: "pulse-dropdown-button",
  title: "Navigation/Dropdown Button",
};

export default meta;

type Story = StoryObj;

export const Primary: Story = {
  render: () =>
    html`<pulse-dropdown-button variant="primary" text="Options">
        <pulse-dropdown-button-item text="Item 1"></pulse-dropdown-button-item>
        <pulse-dropdown-button-item text="Item 2"></pulse-dropdown-button-item>
        <pulse-dropdown-button-item
          text="Danger Item"
          variant="danger"
        ></pulse-dropdown-button-item>
      </pulse-dropdown-button>
      <p>lorem ipsum</p> `,
};

Primary.play = async ({ canvasElement }) => {
  const dropdownButton = canvasElement.querySelector(
    "pulse-dropdown-button",
  ) as PulseDropdownButton;

  const button = dropdownButton.shadowRoot?.querySelector(
    "button",
  ) as HTMLButtonElement;
  await userEvent.click(button);
  expect(dropdownButton.isOpen).toBeTruthy();

  await userEvent.click(button);
  expect(dropdownButton.isOpen).toBeFalsy();

  await userEvent.click(button);
  await userEvent.click(canvasElement);
  expect(dropdownButton.isOpen).toBeFalsy();
};

export const withButton: Story = {
  render: () =>
    html`<pulse-dropdown-button variant="primary" text="Options">
      <pulse-dropdown-button-item></pulse-dropdown-button-item>
      <pulse-dropdown-button-item></pulse-dropdown-button-item>
      <pulse-dropdown-button-item variant="danger"
        ><form><button>Button</button></form></pulse-dropdown-button-item
      >
    </pulse-dropdown-button> `,
};

export const withIconButton: Story = {
  render: () =>
    html`<pulse-dropdown-button variant="primary" text="Options">
      <pulse-dropdown-button-item></pulse-dropdown-button-item>
      <pulse-dropdown-button-item></pulse-dropdown-button-item>
      <pulse-dropdown-button-item variant="danger"></pulse-dropdown-button-item>
      <pulse-icon slot="text" icon="menu"></pulse-icon>
    </pulse-dropdown-button> `,
};
