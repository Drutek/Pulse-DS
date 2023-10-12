import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import style from "./field-note.scss?inline";

@customElement("pulse-field-note")
export class PulseFieldNote extends LitElement {
  static styles = unsafeCSS(style);

  @property({ type: String })
  variant: "default" | "error" | "warning" | "success" = "default";

  render() {
    const classes = {
      "pulse-c-field-note": true,
      [`pulse-c-field-note--${this.variant}`]: true,
    };
    return html`<div class="${classMap(classes)}"><slot></slot></div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-field-note": PulseFieldNote;
  }
}
