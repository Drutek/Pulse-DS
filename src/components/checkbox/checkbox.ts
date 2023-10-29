import { html, unsafeCSS } from "lit";
import { customElement, property, query } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import style from "./checkbox.scss?inline";
import { PulseFormElement } from "../PulseFormElement";

@customElement("pulse-checkbox")
export class PulseCheckbox extends PulseFormElement {
  readonly type = "checkbox";
  static styles = unsafeCSS(style);

  @query("input")
  field!: HTMLInputElement;

  @property()
  name: string;

  @property()
  label!: string;

  /**
   * Checked property
   */
  @property({ type: Boolean })
  checked = false;

  protected override defaultValue: boolean;

  connectedCallback() {
    super.connectedCallback();
    this.setFormData();
    this.defaultValue = this.checked;
  }

  private setFormData() {
    this.checked
      ? this.internals.setFormValue(this.value)
      : this.internals.setFormValue(null);
  }

  handleOnChange() {
    this.checked = !this.checked;
    this.setFormData();
    // send out a change event
    const changeEvent = new Event("change", {
      bubbles: true,
      cancelable: true,
    });
    this.dispatchEvent(changeEvent);
  }

  formResetCallback(): void {
    this.checked = this.defaultValue;
    this.field.checked = this.defaultValue;
    this.setFormData();
    this.requestUpdate();
  }

  render() {
    const classes = {
      "pulse-c-checkbox": true,
      "pulse-c-checkbox--checked": this.checked,
    };
    return html`
      <div class="${classMap(classes)}">
        <input
          id="checkbox"
          type="checkbox"
          name="${this.name}"
          class="pulse-c-checkbox__input"
          value="${this.value}"
          ?checked="${this.checked}"
          @change=${this.handleOnChange}
        />
        <label class="pulse-c-checkbox__label" for="checkbox"
          >${this.label}</label
        >
      </div>
      ${this.errors.length > 0 ? this.renderErrors() : null}
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-checkbox": PulseCheckbox;
  }
}
