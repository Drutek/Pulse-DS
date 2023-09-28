import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { PulseFormElement } from "../PulseFormElement";

import style from "./button.scss?inline";

@customElement("pulse-button")
class PulseButton extends PulseFormElement {
  static styles = unsafeCSS(style);
  static formAssociated = true;
  @property()
  variant: "primary" | "secondary" = "primary";

  @property()
  size: "lg" | "md" | "sm" = "md";

  @property({ type: Boolean })
  fullWidth: boolean;

  @property()
  text: string;

  render() {
    console.log(this.fullWidth);
    const classes = {
      "pulse-c-button": true,
      [`pulse-c-button--${this.variant}`]: true,
      [`pulse-c-button--${this.size}`]: true,
      "pulse-c-button--full-width": this.fullWidth,
    };
    return html`<button class="${classMap(classes)}">
      <slot name="icon"></slot>${this.text}
    </button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-button": PulseButton;
  }
}
