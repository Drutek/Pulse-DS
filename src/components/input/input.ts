import { html, unsafeCSS } from "lit";
import { customElement, property, query } from "lit/decorators.js";
import { ifDefined } from "lit/directives/if-defined.js";
import { classMap } from "lit/directives/class-map.js";
import { PulseFormElement } from "../PulseFormElement";

import style from "./input.scss?inline";

@customElement("pulse-input")
export class PulseInput extends PulseFormElement {
  static formAssociated = true;
  static styles = unsafeCSS(style);

  @query("input")
  field!: HTMLInputElement;

  @property({ type: String })
  name!: string;

  @property({ type: String })
  placeholder!: string;

  @property({ type: String })
  label!: string;

  @property({ type: String })
  type: "text" | "password" | "email" | "number" | "tel" | "url" = "text";

  render() {
    const classes = {
      "pulse-c-input": true,
    };
    return html`<label for="input" class="pulse-c-input__label">${
      this.label
    }</label><input name="${this.name}" id="input" type="${
      this.type
    }" class="${classMap(classes)}" placeholder="${ifDefined(
      this.placeholder,
    )}"><slot></slot></input>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-input": PulseInput;
  }
}
