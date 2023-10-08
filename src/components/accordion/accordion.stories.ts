import type { Meta, StoryObj } from "@storybook/web-components";
import "./accordion";
import "../accordion-panel/accordion-panel";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-accordion",
  title: "Interactive/Accordion",
};

export default meta;

type Story = StoryObj;

export const Default: Story = {
  render: () =>
    html`<pulse-accordion>
      <pulse-accordion-panel>
        <span slot="heading">Accordion Two</span>
        <p>
          lorem ipsum lorem ipsumlorem ipsumlorem ipsum lorem ipsum lorem ipsum
          lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem
          ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum
          lorem ipsum lorem ipsum lorem ipsum
        </p>
        <p>
          lorem ipsum lorem ipsumlorem ipsumlorem ipsum lorem ipsum lorem ipsum
          lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem
          ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum
          lorem ipsum lorem ipsum lorem ipsum
        </p>
      </pulse-accordion-panel>
      <pulse-accordion-panel>
        <span slot="heading">Accordion Two</span>
        <p>
          lorem ipsum lorem ipsumlorem ipsumlorem ipsum lorem ipsum lorem ipsum
          lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem
          ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum
          lorem ipsum lorem ipsum lorem ipsum
        </p>
        <p>
          lorem ipsum lorem ipsumlorem ipsumlorem ipsum lorem ipsum lorem ipsum
          lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem
          ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum
          lorem ipsum lorem ipsum lorem ipsum
        </p>
      </pulse-accordion-panel>
    </pulse-accordion>`,
};
