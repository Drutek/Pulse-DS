import type { Meta, StoryObj } from "@storybook/web-components";
import "./dropdown-button";
import "../dropdown-button-item/dropdown-button-item";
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
        <pulse-dropdown-button-item>Item 1</pulse-dropdown-button-item>
        <pulse-dropdown-button-item>Item 2</pulse-dropdown-button-item>
        <pulse-dropdown-button-item variant="danger"
          >Item 3</pulse-dropdown-button-item
        >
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
  // const details = accordionOne.shadowRoot?.querySelector(
  //   "details",
  // ) as HTMLDetailsElement;
  // const summary = accordionOne.shadowRoot?.querySelector(
  //   "summary",
  // ) as HTMLElement;
  // // click the first accordion panel
  // userEvent.click(summary);
  // // wait for the animation to finish
  // await new Promise((resolve) => setTimeout(resolve, 500));
  // // check that the first accordion panel is open by checking the open attribute
  // expect(details.open).toBeTruthy();
  // // Now close it
  // userEvent.click(summary);
  // // wait for the animation to finish
  // await new Promise((resolve) => setTimeout(resolve, 300));
  // // check that the first accordion panel is closed by checking the open attribute
  // expect(details.open).toBeFalsy();
};
