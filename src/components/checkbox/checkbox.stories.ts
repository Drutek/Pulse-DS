import type { Meta, StoryObj } from "@storybook/web-components";
import "./checkbox";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-checkbox",
  title: "Form/Checkbox",
};

export default meta;

type Story = StoryObj;

export const Primary: Story = {
  render: () =>
    html`<pulse-checkbox checked label="My Checkbox"></pulse-checkbox>`,
};
