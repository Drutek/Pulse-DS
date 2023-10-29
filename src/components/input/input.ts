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

  handleInput(event: Event) {
    this.value = (event.target as HTMLInputElement).value;
    this.internals.setFormValue(this.value);
    // send out a change event
    const changeEvent = new Event("change", {
      bubbles: true,
      cancelable: true,
    });
    this.dispatchEvent(changeEvent);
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

  /**
   * Handle keydown event
   * 1) Run implicit form submission on keydown of Enter
   */
  handleKeydown(event: KeyboardEvent) {
    if (event.key === "Enter") {
      this.handleImplicitFormSubmission(); /* 1 */
    }
  }

  render() {
    const classes = {
      "pulse-c-input": true,
      "pulse-c-input--has-errors": this.errors.length > 0,
    };
    return html`<label for="input" class="pulse-c-input__label">${
      this.label
    }</label><input @keydown="${this.handleKeydown}"
    @input="${this.handleInput}" name="${this.name}" id="input" type="${
      this.type
    }" class="${classMap(classes)}" placeholder="${ifDefined(
      this.placeholder,
    )}"><slot></slot></input>
    ${this.errors.length > 0 ? this.renderErrors() : null}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-input": PulseInput;
  }
}
