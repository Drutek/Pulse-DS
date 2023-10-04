import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import style from "./footer-navigation-item.scss?inline";

@customElement("pulse-footer-navigation-item")
export class PulseFooterNavigationItem extends LitElement {
  static styles = unsafeCSS(style);

  // @TODO: Kevin - do we want tradtional HTML or this?
  @property()
  text: string;
  @property({ type: String }) link = "";

  @property()
  variant: "primary" | "secondary" = "primary";

  render() {
    const classes = {
      "pulse-c-footer-navigation-item": true,
    };
    return html`
      <li class="${classMap(classes)}">
        <a class="pulse-c-footer-navigation-item__link" href="${this.link}">
          ${this.text}
        </a>
      </li>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-footer-navigation-item": PulseFooterNavigationItem;
  }
}
