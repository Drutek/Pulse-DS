import type { Meta, StoryObj } from "@storybook/web-components";
import "./flush-image-layout-container";
import { LeftSvg } from "./assets/left-svg";
import { RightSvg } from "./assets/right-svg";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-flush-image-layout-container",
  title: "Layout & Containers/Flush Img Container",
};

export default meta;

type Story = StoryObj;

export const Primary: Story = {
  render: () =>
    html`<pulse-flush-image-layout-container>
        ${LeftSvg()}
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto
          neque, facere corporis repudiandae voluptas quibusdam eaque quisquam
          obcaecati ratione veritatis eligendi voluptatum dolorum! Ad, quod
          commodi sapiente fugiat facere ullam.
        </p>
      </pulse-flush-image-layout-container>

      <hr style="margin: 50px 0;" />

      <pulse-layout-container>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto
          neque, facere corporis repudiandae voluptas quibusdam eaque quisquam
          obcaecati ratione veritatis eligendi voluptatum dolorum! Ad, quod
          commodi sapiente fugiat facere ullam.
        </p></pulse-layout-container
      > `,
};

Primary.parameters = {
  layout: "fullscreen",
};

export const AlignRight: Story = {
  render: () =>
    html`<pulse-flush-image-layout-container align="right">
      ${RightSvg()}
      <p>
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Architecto
        neque, facere corporis repudiandae voluptas quibusdam eaque quisquam
        obcaecati ratione veritatis eligendi voluptatum dolorum! Ad, quod
        commodi sapiente fugiat facere ullam.
      </p>
    </pulse-flush-image-layout-container>`,
};

AlignRight.parameters = {
  layout: "fullscreen",
};
