import type { Meta, StoryObj } from "@storybook/web-components";
import "./accordion";
import "../accordion-panel/accordion-panel";
import userEvent from "@testing-library/user-event";
import { expect } from "@storybook/jest";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-accordion",
  title: "Interactive/Accordion",
};

export default meta;

type Story = StoryObj;

export const Primary: Story = {
  render: () =>
    html`<pulse-accordion>
      <pulse-accordion-panel>
        <span slot="heading">Accordion One</span>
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

export const AccordionSmaller: Story = {
  render: () =>
    html`<pulse-accordion>
      <pulse-accordion-panel size="small">
        <span slot="heading">Smaller Heading</span>
        <p>
          lorem ipsum lorem ipsumlorem ipsumlorem ipsum lorem ipsum lorem ipsum
          lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem
          ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum
          lorem ipsum lorem ipsum lorem ipsum
        </p>
      </pulse-accordion-panel>
      <pulse-accordion-panel size="small">
        <span slot="heading">Smaller Heading</span>
        <p>
          lorem ipsum lorem ipsumlorem ipsumlorem ipsum lorem ipsum lorem ipsum
          lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem
          ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum lorem ipsum
          lorem ipsum lorem ipsum lorem ipsum
        </p>
      </pulse-accordion-panel>
    </pulse-accordion>`,
};

export const AccordionEmpty: Story = {
  render: () =>
    html`<pulse-accordion>
      <pulse-accordion-panel>
        <span slot="heading">No content default prop</span>
      </pulse-accordion-panel>
      <pulse-accordion-panel noContent="pleaseee add content">
        <span slot="heading">No content custom message</span>
      </pulse-accordion-panel>
    </pulse-accordion>`,
};

Primary.play = async ({ canvasElement }) => {
  const accordionOne = canvasElement.querySelector(
    "pulse-accordion-panel:nth-child(1)",
  )!;
  const details = accordionOne.shadowRoot?.querySelector(
    "details",
  ) as HTMLDetailsElement;
  const summary = accordionOne.shadowRoot?.querySelector(
    "summary",
  ) as HTMLElement;
  // click the first accordion panel
  userEvent.click(summary);
  // wait for the animation to finish
  await new Promise((resolve) => setTimeout(resolve, 500));
  // check that the first accordion panel is open by checking the open attribute
  expect(details.open).toBeTruthy();
  // Now close it
  userEvent.click(summary);
  // wait for the animation to finish
  await new Promise((resolve) => setTimeout(resolve, 300));
  // check that the first accordion panel is closed by checking the open attribute
  expect(details.open).toBeFalsy();
};
