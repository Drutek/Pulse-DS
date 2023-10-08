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

  /**
   * The type of alert. This will change the icon and the color of the alert.
   */
  @property({ type: String })
  variant: "info" | "success" | "error" = "info";

  /**
   * The role attribute of the alert. When alert is used then it will be announced
   * to screen readers immediately. When status is used then it will be announced
   * to screen readers only when the alert is inserted into the DOM.
   * @see https://www.w3.org/TR/wai-aria-1.1/#alert
   */
  @property({ type: Boolean })
  role: "alert" | "status" = "status";

  render() {
    const classes = {
      "pulse-c-alert": true,
      [`pulse-c-alert--${this.variant}`]: true,
    };

    const svgIcon = html`
      <span aria-hidden="true">${getSvgIcon(this.variant)}</span>
    `;

    return html`<div class="${classMap(classes)}" role="${this.role}">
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
