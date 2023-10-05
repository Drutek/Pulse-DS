import type { Meta, StoryObj } from "@storybook/web-components";
import "./callout-card";
import "../text-passage/text-passage";

import { html } from "lit";

const meta: Meta = {
  component: "pulse-callout-card",
  title: "Cards/Callout Card",
};

export default meta;

type Story = StoryObj;

export const Primary: Story = {
  render: () =>
    html`<pulse-callout-card
      variant="primary"
      title="Managing emails and multiple clients need not be so hard"
      ><svg
        slot="icon"
        width="103"
        height="102"
        viewBox="0 0 103 102"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M1.42333e-05 26.9996C7.7643 27.1059 14.6426 28.677 20.3126 31.7012C12.5389 31.6046 5.6793 30.0141 1.42333e-05 26.9996Z"
          fill="#DB45A8"
        />
        <path
          d="M34.6178 23.7011C34.7518 18.1599 34.9917 12.1439 35.3109 6.70113C36.7759 13.1759 36.531 18.9544 34.6178 23.7011Z"
          fill="#DB45A8"
        />
        <path
          d="M30.6548 41.0909C29.0299 47.3894 27.3465 53.6797 25.6632 59.9617L24.4049 64.6773C23.4466 68.4979 21.4133 73.9677 23.5466 77.1252C25.0382 79.3629 27.9299 80.3574 30.5715 81.2441L39.8964 84.2525C46.0714 86.2664 61.8879 91.4296 67.8545 93.3937C73.4711 95.1092 80.0294 98.1342 85.8377 97.3137C92.271 96.3524 93.2376 89.6809 94.1043 84.037L95.6959 74.4069L98.9293 55.1632L99.7792 56.8455C83.8711 48.1022 66.6295 41.7207 48.8547 37.8587C42.9131 36.5742 36.8965 35.5797 30.8382 34.8338L30.8465 34.7012C36.9465 35.0327 43.0297 35.7288 49.063 36.7233C55.1046 37.7178 61.1046 39.0024 67.0129 40.6516C79.1878 44.033 91.0877 48.6077 102.313 54.5002L102.146 55.6604L99.3876 74.9787L97.9793 84.6338C97.1376 91.8688 95.3043 100.007 86.5377 101.482C79.3544 102.535 73.0045 99.5514 66.4545 97.6121C60.5463 95.7059 44.5964 90.5014 38.4881 88.504C35.0465 87.2609 27.4799 85.1724 24.2799 83.3989C16.03 79.0065 18.0133 70.893 20.3633 63.5668C22.6216 55.8013 24.8799 47.8784 27.1965 40.1378L30.6548 41.0909Z"
          fill="#DB45A8"
        />
        <path
          d="M34.9556 40.7012C43.3321 48.9417 51.4932 58.1005 59.24 66.9698L57.1686 66.3741C68.4616 63.6024 79.8042 60.9632 91.2794 59.0354L91.3126 59.1678C85.8857 61.3024 80.3925 63.2136 74.8744 65.0586C68.9752 67.0442 63.0429 68.881 57.0941 70.7012C53.1337 66.4899 47.8227 60.9218 44.0115 56.6444C40.0179 52.2097 36.0741 47.742 32.3126 43.1005L34.9473 40.7094L34.9556 40.7012Z"
          fill="#DB45A8"
        />
        <path
          d="M24.26 27.8778C21.1579 23.7404 18.9619 19.3762 16.7922 14.9105C14.7137 10.4208 12.7435 5.97856 11.6229 1.17569C18.8642 8.16459 23.7833 18.6091 24.2592 27.8717L24.26 27.8778Z"
          fill="#DB45A8"
        />
      </svg>
      <pulse-text-passage>
        <p>
          Imagine Pulse as your super-smart, always-on personal assistant that
          helps you manage your work more efficiently. It's a tool that lives on
          your computer, designed specifically for people who run small
          businesses or work on their own and often feel overwhelmed with
          emails, tasks, and deadlines.
        </p>
      </pulse-text-passage>
    </pulse-callout-card>`,
};
