import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import style from "./primary-navigation-item.scss?inline";

@customElement("pulse-primary-navigation-item")
export class PulsePrimaryNavigationItem extends LitElement {
  static styles = unsafeCSS(style);

  @property()
  href: string;

  @property()
  text: string;

  @property({ type: Boolean })
  active: boolean;

  render() {
    const classes = {
      "pulse-c-primary-navigation-item": true,
      "pulse-c-primary-navigation-item--active": this.active,
    };
    return html`<a href="${this.href}" class="${classMap(classes)}"
      >${this.text}</a
    >`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-primary-navigation-item": PulsePrimaryNavigationItem;
  }
}
