import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import style from "./footer-navigation.scss?inline";

@customElement("pulse-footer-navigation")
export class PulseFooterNavigation extends LitElement {
  static styles = unsafeCSS(style);

  @property()
  cols: "two" | "three" = "two";

  render() {
    const classes = {
      "pulse-c-footer-navigation": true,
      [`pulse-c-footer-navigation--cols-${this.cols}`]: true,
    };

    return html`<ul class="${classMap(classes)}">
      <slot></slot>
    </ul>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-footer-navigation": PulseFooterNavigation;
  }
}
