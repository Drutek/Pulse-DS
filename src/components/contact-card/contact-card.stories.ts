import type { Meta, StoryObj } from "@storybook/web-components";
import "./contact-card";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-contact-card",
  title: "Global/Contact Card",
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () =>
    html`<pulse-contact-card
      name="Charlotte T."
      phone="+1 (555) 5555"
      email="number22@example.com"
    ></pulse-contact-card>`,
};

export const NoName: Story = {
  render: () =>
    html`<pulse-contact-card
      phone="+1 (555) 5555"
      email="test@test.com"
    ></pulse-contact-card>`,
};
