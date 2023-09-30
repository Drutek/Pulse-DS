import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import style from "./logo.scss?inline";

@customElement("pulse-logo")
export class PulseLogo extends LitElement {
  static styles = unsafeCSS(style);

  @property()
  size: "lg" | "md" | "sm" = "md";

  render() {
    const classes = {
      "pulse-c-logo": true,
      [`pulse-c-logo--${this.size}`]: true,
    };
    return html`<div class="${classMap(classes)}">
      <slot>
        <svg
          class="pulse-c-logo__svg"
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 273 94"
        >
          <defs>
            <style>
              .cls-1 {
                fill: #ff8687;
                stroke: #263238;
                stroke-miterlimit: 10;
                stroke-width: 5px;
              }

              .cls-2 {
                isolation: isolate;
              }

              .cls-3 {
                fill: #263238;
                stroke-width: 0px;
              }
            </style>
          </defs>
          <path
            class="cls-1"
            d="m211.33,86.48c-2.56,0-4.86-1.6-5.74-4.02l-8.07-22.09c-10.37-.68-15.74,3.53-18.98-9.27-4.16,14.25-16.48,8.37-13.44-.1l8.59-18.51c1.04-2.25,3.35-3.65,5.81-3.53,6.64-.46,8.65,15.17,10.96,19.18,15.01.06,15.51-2.39,20.36,13.04l12.87-41.87c1.49-5.49,9.8-5.72,11.59-.31l10.68,29.13h9.92c7.93-.12,7.94,12.35,0,12.23h-14.19c-6.99.77-9.2-16-11.64-20.1l-12.88,41.89c-.78,2.57-3.16,4.33-5.84,4.33Z"
          />
          <g class="cls-2">
            <path
              class="cls-3"
              d="m37.07,46.46c0,9.25-5.4,14.15-11.9,14.15-2.55,0-5-.95-6.8-2.8v15.75h-7.25V31.41h6.6l.35,3.2c1.85-2.3,4.5-3.45,7.7-3.45,6.8,0,11.3,5.1,11.3,15.3Zm-7.2,0c0-5-2.45-8.25-5.75-8.25-2.9,0-5.75,2.55-5.75,6.5v4.45c0,3.3,3.45,4.75,5.75,4.75,2.8,0,5.75-2.45,5.75-7.45Z"
            />
            <path
              class="cls-3"
              d="m70.02,31.56v28.9h-6.65l-.55-3.85c-1.5,2.7-4.15,4.2-8.05,4.2-8.4,0-8.35-7-8.35-15.1v-14.2h7.25v16.45c0,3.35.2,5.85,2.5,5.85,3.4,0,6.6-1.6,6.6-7.55v-14.7h7.25Z"
            />
            <path class="cls-3" d="m80.72,60.46V18.36h7.25v42.1h-7.25Z" />
            <path
              class="cls-3"
              d="m119.22,51.81c0,3.4-1.75,8.95-10.8,8.95-4.95,0-8.85-2.55-11.9-6.25l4.8-4.8s3.1,4.65,7.1,4.65c1.65,0,3.2-.8,3.2-2.55,0-4.7-11.6-4.25-11.6-12.2,0-3.4,2.1-8.35,9.4-8.35,5.8,0,9.05,3.15,10.15,5l-4.9,3.85s-1.5-2.15-3.85-2.15c-1.4,0-2.15.7-2.15,1.9,0,2.6,10.55,3.65,10.55,11.95Z"
            />
            <path
              class="cls-3"
              d="m153.72,54.81c-3.35,4-8.1,6.1-12.6,6.1-6.95,0-13.35-4.95-13.35-15.5,0-9.7,6.95-14.35,13.6-14.35,6.15,0,12.05,3.95,12.05,11.55,0,.6,0,1.25-.1,1.9l-16.35,7.05c1.45,1.65,3.5,2.4,5.55,2.4,2.6,0,5.25-1.2,6.65-3.3l4.55,4.15Zm-18.7-9.05l10.65-4.6c0-2.05-2-3.35-4.25-3.35-2.95,0-6.4,2.2-6.4,7.75v.2Z"
            />
          </g>
        </svg>
      </slot>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-logo": Pulselogo;
  }
}
