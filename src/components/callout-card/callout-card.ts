import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import "../heading/heading";

import style from "./callout-card.scss?inline";

@customElement("pulse-callout-card")
export class PulseCalloutCard extends LitElement {
  static styles = unsafeCSS(style);

  @property({ type: String })
  title = "Callout Card";

  render() {
    const classes = {
      "pulse-c-callout-card": true,
    };
    return html`<div class="${classMap(classes)}">
      <div class="pulse-c-callout-card__image"><slot name="icon"></slot></div>
      <pulse-heading variant="headline" tagname="h2"
        >${this.title}</pulse-heading
      ><slot></slot>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-callout-card": PulseCalloutCard;
  }
}
