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
  name?: string;

  @property()
  label!: string;

  /**
   * Checked property
   */
  @property({ type: Boolean })
  checked = false;

  protected override defaultValue: boolean;

  /**
   * Connected callback
   * 1) Set the fieldId if it is not set
   * 2) Set the form value if the checkbox is checked
   * 3) Set the form value to null if the checkbox is not checked
   * 4) Set the aria-describedby if the fieldNote is set
   */
  connectedCallback() {
    super.connectedCallback();
    this.setFormData(); // 2, 3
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
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-checkbox": PulseCheckbox;
  }
}
