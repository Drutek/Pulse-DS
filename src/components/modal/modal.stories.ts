import type { Meta, StoryObj } from "@storybook/web-components";
import "./modal";
import "../heading/heading";
import "../text-passage/text-passage";
import "../button-group/button-group";
import "../button/button";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-modal",
  title: "Layout & Containers/Modal",
};

export default meta;

type Story = StoryObj;

export const Primary: Story = {
  render: () =>
    html`<pulse-modal variant="primary" isOpen
      ><pulse-heading variant="headline-sm">Modal Title</pulse-heading>
      <pulse-text-passage>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla nec dui
        </p>
      </pulse-text-passage>
      <pulse-button-group slot="footer" isNarrow>
        <pulse-button variant="primary" text="Save"></pulse-button>
        <pulse-button variant="secondary" text="Cancel"></pulse-button>
      </pulse-button-group>
    </pulse-modal>`,
};
