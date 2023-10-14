import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import style from "./secondary-navigation-item.scss?inline";

@customElement("pulse-secondary-navigation-item")
export class PulseSecondaryNavigationItem extends LitElement {
  static styles = unsafeCSS(style);

  @property()
  href: string;

  @property()
  text: string;

  @property({ type: Boolean })
  active: boolean;

  render() {
    const classes = {
      "pulse-c-secondary-navigation-item": true,
      "pulse-c-secondary-navigation-item--active": this.active,
    };
    return html`<a href="${this.href}" class="${classMap(classes)}"
      >${this.text}</a
    >`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-secondary-navigation-item": PulseSecondaryNavigationItem;
  }
}
