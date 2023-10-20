import { property } from "lit/decorators.js";
import { LitElement } from "lit";
import { html } from "lit";
import "./field-note/field-note";

export interface DsElementInternals extends ElementInternals {
  formResetCallback: () => void;
  ariaRole: string;
}

export abstract class PulseFormElement extends LitElement {
  /**
   * @internal
   *
   * Tells the browser to treat the element like a form field.
   * Ties the element to the HTML form it is in.
   *
   */
  static formAssociated = true;

  abstract type: string;
  /**
   * @internal
   *
   * An instance of element internals.
   * Contains properties and methods that allows the element
   * to participate fully in the HTML form it's in.
   */
  internals: DsElementInternals;

  /**
   * @internal
   *
   * Stores the value for the `value` getter and setter.
   */
  internalValue: string;

  /**
   * @internal
   *
   * Stores the intial value of the field so that it can be reset
   */
  protected defaultValue: string | boolean;

  /**
   * @internal
   * The underlying HTML form field.
   * This should be implemented with `@query`
   * in the implementing class.
   */
  abstract field:
    | HTMLInputElement
    | HTMLSelectElement
    | HTMLTextAreaElement
    | HTMLButtonElement;
  /**
   * The value of the form field.
   */
  @property()
  get value() {
    return this.internalValue;
  }

  @property({ type: Array })
  errors: string[] = [];

  @property({ type: String })
  name!: string;

  protected renderErrors() {
    return html`<ul
      class="pulse-errors"
      style="padding-left: 0; list-style:none;"
    >
      ${this.errors.map(
        (error) =>
          html`<li>
            <pulse-field-note variant="error">${error}</pulse-field-note>
          </li>`,
      )}
    </ul>`;
  }

  /**
   * Sets the value of the form field.
   * 1. Stores the new value so it can be retrieved by the getter.
   * 2. Sets the current value of the control.
   * 3. Updates the actual field.
   * 4. Rerenders the component.
   */
  set value(newValue) {
    const oldValue = this.value;

    this.internalValue = newValue; // 1

    if (this.type !== "checkbox" && this.type !== "radio") {
      this.internals.setFormValue(newValue); // 2
    }

    this.updateField(); // 3

    this.requestUpdate("value", oldValue); // 4
  }

  /**
   * update the actual field's value
   */
  protected updateField() {
    if (this.field) {
      this.value == undefined
        ? (this.field.value = "")
        : (this.field.value = this.value);
    }
  }
  protected firstUpdated() {
    if (this.type !== "checkbox" && this.type !== "radio") {
      const value = this.value || this.getAttribute("value");
      this.defaultValue = value !== null ? value : "";
    }
    this.updateField();
  }

  formResetCallback() {
    this.value = this.defaultValue as string;
    this.updateField();
  }

  constructor() {
    super();
    this.internals = this.attachInternals() as DsElementInternals;
  }
}
