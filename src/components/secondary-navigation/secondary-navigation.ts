import { LitElement, html, unsafeCSS } from "lit";
import { customElement } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import style from "./secondary-navigation.scss?inline";

@customElement("pulse-secondary-navigation")
export class PulseSecondaryNavigation extends LitElement {
  static styles = unsafeCSS(style);

  render() {
    const classes = {
      "pulse-c-secondary-navigation": true,
    };
    return html`<nav class="${classMap(classes)}"><slot></slot></nav>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-secondary-navigation": PulseSecondaryNavigation;
  }
}
