import type { Meta, StoryObj } from "@storybook/web-components";
import "./input";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-input",
  title: "Form/Input",
};

export default meta;

type Story = StoryObj;

export const Primary: Story = {
  render: () =>
    html`<pulse-input label="Form Label" variant="primary"></pulse-input>`,
};

export const Errors: Story = {
  render: () =>
    html`<pulse-input
      label="Form Label"
      variant="primary"
      errors='["This field is required", "This field is invalid"]'
    ></pulse-input>`,
};
