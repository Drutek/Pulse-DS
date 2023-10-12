import type { Meta, StoryObj } from "@storybook/web-components";
import "./checkbox";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-checkbox",
  title: "Form/Checkbox",
};

export default meta;

type Story = StoryObj;

export const Checked: Story = {
  render: () =>
    html`<pulse-checkbox checked label="My Checkbox"></pulse-checkbox>`,
};

export const Unchecked: Story = {
  render: () => html`<pulse-checkbox label="My Checkbox"></pulse-checkbox>`,
};

export const Errors: Story = {
  render: () =>
    html`<pulse-checkbox
      label="My Checkbox"
      errors='["This field is required", "This field is invalid"]'
    ></pulse-checkbox>`,
};
