import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import style from "./primary-navigation.scss?inline";

@customElement("pulse-primary-navigation")
export class PulsePrimaryNavigation extends LitElement {
  static styles = unsafeCSS(style);

  render() {
    const classes = {
      "pulse-c-primary-navigation": true,
    };
    return html`<nav class="${classMap(classes)}"><slot></slot></nav>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-primary-navigation": PulsePrimaryNavigation;
  }
}
