import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import { infoSvg } from "./assets/info-svg";
import { errorSvg } from "./assets/error-svg";
import { successSvg } from "./assets/success-svg";

import style from "./alert.scss?inline";

const getSvgIcon = (type: string) => {
  switch (type) {
    case "success":
      return successSvg();
    case "error":
      return errorSvg();
    default:
      return infoSvg();
  }
};

@customElement("pulse-alert")
export class PulseAlert extends LitElement {
  static styles = unsafeCSS(style);

  @property({ type: String })
  type: "info" | "success" | "error" = "info";

  render() {
    const classes = {
      "pulse-c-alert": true,
      [`pulse-c-alert--${this.type}`]: true,
    };

    const svgIcon = html`${getSvgIcon(this.type)}`;

    return html`<div class="${classMap(classes)}">
      <div class="pulse-c-alert__icon">${svgIcon}</div>
      <div class="pulse-c-alert__content">
        <slot></slot>
      </div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-alert": PulseAlert;
  }
}
