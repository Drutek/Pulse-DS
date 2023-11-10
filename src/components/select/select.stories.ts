import type { Meta, StoryObj } from "@storybook/web-components";
import "./select";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-select",
  title: "Form/Select",
  args: {
    items: [
      {
        optGroupLabel: "Option Group",
        options: [
          {
            label: "Option Group Item 1",
            value: "option-group-item-1",
            selected: true,
          },
          {
            label: "Option Group Item 2",
            value: "option-group-item-2",
          },
          {
            label: "Option Group Item 3",
            value: "option-group-item-3",
          },
        ],
      },
      {
        label: "No option group item 1",
        value: "no-option-group-item-1",
      },
      {
        label: "No option group item 2",
        value: "no-option-group-item-2",
        selected: true,
      },
    ],
  },
};

export default meta;

type Story = StoryObj;

export const Primary: Story = {
  render: ({ items }) => html`<pulse-select .items=${items}></pulse-select>`,
};

export const WithErrors: Story = {
  render: ({ items }) =>
    html`<pulse-select
      .items=${items}
      errors='["This field is required", "This field is invalid"]'
    ></pulse-select>`,
};
