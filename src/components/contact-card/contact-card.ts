import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import style from "./contact-card.scss?inline";

@customElement("pulse-contact-card")
export class PulseContactCard extends LitElement {
  static styles = unsafeCSS(style);

  @property()
  name: string;

  @property()
  email: string;

  @property()
  phone: string;

  render() {
    const classes = {
      "pulse-c-contact-card": true,
    };
    return html`<div class="${classMap(classes)}">
      <div class="pulse-c-contact-card__content">
        ${this.name
          ? html`<div class="pulse-c-contact-card__name">${this.name}</div>`
          : null}
        ${this.email
          ? html`<div class="pulse-c-contact-card__email">${this.email}</div>`
          : null}
        ${this.phone
          ? html`<div class="pulse-c-contact-card__phone">${this.phone}</div>`
          : null}
      </div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-contact-card": PulseContactCard;
  }
}
