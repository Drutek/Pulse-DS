import type { Meta, StoryObj } from "@storybook/web-components";
import "./text-area";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-text-area",
  title: "Form/Text Area",
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () =>
    html`<pulse-text-area
      label="Text Area"
      variant="primary"
    ></pulse-text-area>`,
};

export const Errors: Story = {
  render: () =>
    html`<pulse-text-area
      label="Text Area"
      variant="primary"
      errors='["This field is required", "This field is invalid"]'
    ></pulse-text-area>`,
};

export const WithContent: Story = {
  render: () =>
    html`<pulse-text-area
      label="Text Area"
      variant="primary"
      value="Hello World"
    >
      ></pulse-text-area
    >`,
};

export const WithHTMLInValue: Story = {
  render: () =>
    html`<pulse-text-area
      label="Text Area"
      variant="primary"
      value="&lt;h1&gt;Hello World&lt;/h1&gt;"
    >
    </pulse-text-area>`,
};
