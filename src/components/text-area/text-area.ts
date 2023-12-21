import { html, unsafeCSS } from "lit";
import { customElement, property, query } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { ifDefined } from "lit/directives/if-defined.js";
import { unsafeHTML } from "lit/directives/unsafe-html.js";

import style from "./text-area.scss?inline";
import { PulseFormElement } from "../PulseFormElement";

@customElement("pulse-text-area")
export class PulseTextArea extends PulseFormElement {
  static styles = unsafeCSS(style);
  readonly type = "textarea";

  @query("textarea")
  field!: HTMLTextAreaElement;

  @property({ type: String })
  label!: string;

  handleInput(event: Event) {
    this.value = (event.target as HTMLInputElement).value;
    this.internals.setFormValue(this.value);
  }

  decodeHTMLSpecialChars(value: string) {
    const txt = document.createElement("textarea");
    txt.innerHTML = value;
    return txt.value;
  }

  render() {
    const classes = {
      "pulse-c-text-area": true,
    };
    return html` <label class="pulse-c-text-area__label" for="${this.name}">${
      this.label
    }</label>
      <textarea
        class="${classMap(classes)}"
        @input="${this.handleInput}"
        name="${ifDefined(this.name)}"
        id="textarea"
        .value="${this.decodeHTMLSpecialChars(this.value)}"
      >
</textarea>
      ${this.errors.length > 0 ? this.renderErrors() : null}</label
    >`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-text-area": PulseTextArea;
  }
}
