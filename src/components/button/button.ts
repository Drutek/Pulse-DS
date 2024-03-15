import { html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { query } from "lit/decorators/query.js";
import { classMap } from "lit/directives/class-map.js";
import { PulseFormElement } from "../PulseFormElement";

import style from "./button.scss?inline";

@customElement("pulse-button")
export class PulseButton extends PulseFormElement {
  static styles = unsafeCSS(style);
  static formAssociated = true;
  @property()
  variant: "primary" | "secondary" | "danger" = "primary";

  @property()
  size: "lg" | "md" | "sm" | "xs" = "md";

  @property({ type: Boolean })
  fullWidth: boolean;

  @property()
  text!: string;

  @property()
  href: string;

  @property()
  ariaLabel: string;

  @property()
  type: "button" | "submit" | "reset" = "button";

  @query("button")
  field!: HTMLButtonElement;

  formSubmit() {
    const form = this.internals.form;
    if (form) {
      const submitEvent = new Event("submit", {
        bubbles: true,
        cancelable: true,
      });
      form.dispatchEvent(submitEvent);
      form.submit();
    }
  }
  clickHandler() {
    if (this.type === "submit") {
      this.formSubmit();
    } else if (this.type === "reset") {
      this.formReset();
    }
  }
  formReset() {
    const form = this.internals.form;
    if (form) {
      form.reset();
    }
  }

  render() {
    const classes = {
      "pulse-c-button": true,
      [`pulse-c-button--${this.variant}`]: true,
      [`pulse-c-button--${this.size}`]: true,
      "pulse-c-button--is-link": this.href,
      "pulse-c-button--full-width": this.fullWidth,
    };

    if (this.href) {
      return html`<a
        class="${classMap(classes)}"
        href="${this.href}"
        part="button"
      >
        <slot name="icon"></slot>${this.text}
      </a>`;
    }
    return html`<button
      class="${classMap(classes)}"
      @click="${this.clickHandler}"
      part="button"
      aria-label="${this.ariaLabel}"
    >
      <slot name="icon"></slot>${this.text}
    </button>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-button": PulseButton;
  }
}
