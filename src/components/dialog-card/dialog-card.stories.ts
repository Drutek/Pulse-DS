import type { Meta, StoryObj } from "@storybook/web-components";
import "./dialog-card";
import "../avatar/avatar";
import imageURL from "../avatar/assets/suzie.png";
import { expect } from "@storybook/jest";
import isChromatic from "chromatic/isChromatic";

import { html } from "lit";
import { PulseDialogCard } from "./dialog-card";

const meta: Meta = {
  component: "pulse-dialog-card",
  title: "Card/Dialog Card",
};

export default meta;

type Story = StoryObj;

export const Primary: Story = {
  render: () =>
    html`<pulse-dialog-card variant="primary" title="Daily Digest">
      <pulse-avatar
        slot="avatar"
        variant="primary"
        src="${imageURL}"
        size="small"
      ></pulse-avatar>
      <p>
        Good day, Team Drutek! Happy Wednesday! I hope everyone's enjoying the
        week 💃 <br />
        Let's dive into the brief, shall we? 🏊‍♀️<br />
        <br />
        ## Pfizer 💊<br />
        - Jason Enter, the developer lead, wants us to set up Chromatic in their
        web components library as a part of the Franklin project. This task is
        due on 27th October 2023. 📆<br />
        - The Microsoft Teams meeting Jason had set up with us has been
        cancelled, meaning more time for us to... well, work on Pfizer's stuff.
        (or Kevin to drink more coffee ☕️)<br />
        <br />
        ## Big Medium 👩‍💻<br />
        - Jessi Hall is trying to create a core working group with UPS and needs
        staff availability. Mark your calendars! 📅<br />
        - The "Big Medium Labs: Process Improvement Opportunities" meeting was
        supposed to be on Monday, October 16th, but it's been moved to Tuesday,
        October 17th, at 2:30pm-3:30pm. Make sure to pencil it in!<br />
        <br />
        ## Sequre 🏡<br />
        - Jack Wright needs a document from a non-existent Drupal site (sounds
        like a mystery novel, doesn't it?). Luckily, we have a backup of the
        database. No tasks for Server Migrations right now, let's see how long
        that lasts... 👀<br />
        <br />
        ## Spoked 🚲<br />
        - All quiet on the Spoked front. No new messages, no new tasks. Sounds
        like we've spun our wheels on this one for now. 🚴‍♀️<br />
        <br />
        ## Drutek (That's us!) 👨‍💻<br />
        - We have an open task to integrate a calendar into Pulse (the calendar
        functionality task) due at the end of November.<br />
        - We're also overdue on investigating LLM's task guidance, which
        involves Dr. Frank and vector searches. <br />
        - We've also tackled that £40 fee for the information commissioner,
        which feels good. <br />
        - No tasks for the Drutek Website, it's as deserted as my social life on
        a Saturday night.<br />
        <br />
        ## Nick Cross 🐴<br />
        No new messages or tasks for or from Nick. Impressive. He must be
        horsing around in Luxembourg. 🐎<br />
        <br />
        ## Bluecroft 🌆<br />
        No updates or open tasks for the 'Bluecroft Finance' project. Seems
        we're clear, for now. <br />
        <br />
        Here's a joke to lighten the mood:<br />
        <br />
        Why don't developers go broke?<br />
        <br />
        Because they always have a cache! 😆 <br />
        <br />
        That's all folks! Let's hit the ground running and have a great day! 🏇
        <br />
        <br />
        Your ever-efficient assistant,<br />
        <br />
        Suzy 🌷
      </p></pulse-dialog-card
    >`,
};

// Write a test for the dialog card component that checks that the dialog card is scrollable when the content is larger than the container.

Primary.play = async ({ canvasElement }) => {
  // if we're in Chromatic, we don't want to run this test
  if (isChromatic()) {
    return;
  }
  const dialogCard = canvasElement.querySelector(
    "pulse-dialog-card",
  ) as PulseDialogCard;
  const componentWrapper = dialogCard.shadowRoot?.querySelector(
    ".pulse-c-dialog-card",
  ) as HTMLElement;
  const content = dialogCard.shadowRoot?.querySelector(
    ".inner-content",
  ) as HTMLElement;
  const container = dialogCard.shadowRoot?.querySelector(
    ".container",
  ) as HTMLElement;
  // check that the dialog card is scrollable
  expect(content.scrollHeight).toBeGreaterThan(container.clientHeight);
  // Check it has a class of pulse-c-dialog-card--scrollable
  expect(
    componentWrapper.classList.contains("pulse-c-dialog-card--scrollable"),
  ).toBe(true);
  // Wait for the component to update
  await dialogCard.updateComplete;
  // Wait 300ms for the animation to finish
  await new Promise((resolve) => setTimeout(resolve, 300));
  // Now scroll to the bottom and check that the dialog card has a class of pulse-c-dialog-card--scroll-at-bottom
  content.scrollTop = content.scrollHeight - content.clientHeight;
  // Wait for the component to update
  await new Promise((resolve) => setTimeout(resolve, 300));
  expect(
    componentWrapper.classList.contains(
      "pulse-c-dialog-card--scroll-at-bottom",
    ),
  ).toBe(true);
};
