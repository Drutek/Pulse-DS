import type { Meta, StoryObj } from "@storybook/web-components";
import "./button-group";
import "../button/button";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-button-group",
  title: "Interactive/Button Group",
};

export default meta;

type Story = StoryObj;

export const Primary: Story = {
  render: () =>
    html`<pulse-button-group variant="primary">
      <pulse-button variant="primary" text="Button 1"></pulse-button>
      <pulse-button variant="primary" text="Button 2"></pulse-button>
    </pulse-button-group>`,
};
