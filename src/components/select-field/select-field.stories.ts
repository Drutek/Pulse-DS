import type { Meta, StoryObj } from "@storybook/web-components";
import "./select-field";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-select-field",
  title: "Form/Select Field",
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
      },
    ],
  },
};

export default meta;

type Story = StoryObj;

export const Primary: Story = {
  render: ({ items }) =>
    html`<pulse-select-field .items=${items}></pulse-select-field>`,
};
