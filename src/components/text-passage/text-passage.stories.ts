import type { Meta, StoryObj } from "@storybook/web-components";
import "./text-passage";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-text-passage",
  title: "Typography/Text Passage",
};

export default meta;

type Story = StoryObj;

export const Primary: Story = {
  render: () =>
    html`<pulse-text-passage variant="primary">
      <p>
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed euismod,
        velit vel bibendum bibendum, elit elit bibendum elit, vel bibendum elit
        elit elit. Sed euismod, velit vel bibendum bibendum, elit elit bibendum
        elit, vel bibendum elit elit elit.
      </p>
    </pulse-text-passage>`,
};
