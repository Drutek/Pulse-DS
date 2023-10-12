import type { Meta, StoryObj } from "@storybook/web-components";
import "./field-note";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-field-note",
  title: "Form/Field Note",
};

export default meta;

type Story = StoryObj;

export const Error: Story = {
  render: () =>
    html`<pulse-field-note variant="error">I am error</pulse-field-note>`,
};

export const Warning: Story = {
  render: () =>
    html`<pulse-field-note variant="warning"
      >Warning Example</pulse-field-note
    >`,
};

export const Success: Story = {
  render: () =>
    html`<pulse-field-note variant="success"
      >Success Example</pulse-field-note
    >`,
};
