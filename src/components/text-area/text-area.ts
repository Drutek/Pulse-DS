import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property, query } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { ifDefined } from "lit/directives/if-defined.js";

import style from "./text-area.scss?inline";
import { PulseFormElement } from "../PulseFormElement";

@customElement("pulse-text-area")
export class PulseTextArea extends PulseFormElement {
  static styles = unsafeCSS(style);
  readonly type = "textarea";

  @query("textarea")
  field!: HTMLTextAreaElement;

  handleInput(event: Event) {
    this.value = (event.target as HTMLInputElement).value;
    this.internals.setFormValue(this.value);
  }

  /**
   * Handles implicit form submission
   * 1) By dispatching a 'submit' event on the form element. This is because calling the submit method on the form element does not trigger the submit event.
   * 2) Calling the submit method on the form.
   * @returns void
   */
  handleImplicitFormSubmission() {
    if (!this.internals.form) return;
    this.internals.form.dispatchEvent(
      new Event("submit", { bubbles: true, composed: true }),
    ); /* 1 */
    this.internals.form.submit(); /* 2 */
  }

  render() {
    const classes = {
      "pulse-c-text-area": true,
    };
    return html` <label class="pulse-c-text-area__label" for="${
      this.name
    }"></label>
      <textarea
        class="${classMap(classes)}"
        @input="${this.handleInput}"
        name="${ifDefined(this.name)}"
        id="textarea"
        .value="${this.value}"
      >
</textarea
      >
      ${this.errors.length > 0 ? this.renderErrors() : null}</label
    >`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-text-area": PulseTextArea;
  }
}
