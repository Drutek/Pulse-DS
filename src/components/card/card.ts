import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import "../heading/heading";

import style from "./card.scss?inline";

@customElement("pulse-card")
export class PulseCard extends LitElement {
  static styles = unsafeCSS(style);

  @property({ type: String })
  variant: "promo" | "info" = "promo";

  @property({ type: String })
  title: string;

  render() {
    const hasImage = this.querySelector("[slot='image']") !== null;
    const classes = {
      "pulse-c-card": true,
      "pulse-c-card--marketing": this.variant === "promo",
      "pulse-c-card--info": this.variant === "info",
      "pulse-c-card--has-image": hasImage,
    };
    return html`<article class="${classMap(classes)}">
      <div class="pulse-c-card__header">
        <div class="pulse-c-card__image">
          <slot name="image"></slot>
        </div>
        <pulse-heading variant="title" tagname="h2">${this.title}</pulse-heading>
        <slot name="actions"></slot>
      </div>
      <div class="pulse-c-card__body">
        <slot></slot>
      </div>
      <div class="pulse-c-card__footer">
        <slot name="footer"></slot>
      </div>
    </article>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-card": PulseCard;
  }
}
