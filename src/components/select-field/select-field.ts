import { html, unsafeCSS } from "lit";
import { ifDefined } from "lit-html/directives/if-defined.js";
import { customElement, property, query, queryAll } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import { PulseFormElement } from "../PulseFormElement";

import style from "./select-field.scss?inline";

type OptionType = {
  label: string;
  value: string;
  selected?: boolean;
};

type ItemType = {
  optGroupLabel?: string;
  options?: OptionType[];
  label?: string;
  value?: string;
};

@customElement("pulse-select-field")
export class PulseSelectField extends PulseFormElement {
  readonly type = "select";
  static get styles() {
    return unsafeCSS(style.toString());
  }

  /**
   * The unique id of the field
   */
  @property()
  fieldId?: string = "";

  /**
   * The form field's label
   */
  @property()
  label: string = "Label";

  /**
   * Checkbox name attribute property
   */
  @property()
  name: string = "";

  /**
   * Field note
   */
  @property()
  fieldNote?: string;

  /**
   * Aria describedby
   * 1) Used to connect the field note in select field to the select menu for accessibility
   */
  @property()
  ariaDescribedBy?: string;

  /**
   * Required attribute
   */
  @property({ type: Boolean })
  required: boolean = false;

  /**
   * Disabled attribute
   */
  @property({ type: Boolean })
  disabled?: boolean;

  /**
   * Select field option items
   * 1) optGroupLabel groups `options` items. Only use `label` when not grouping items
   * 2) `label` represents the `<option>` label
   */
  @property({ type: Array })
  items: ItemType[] = [];

  /**
   * Style variant
   * * <ds-text-passage size="sm">
   * <ul>
   * <li>**display** applies branded, bolder display form fields</li>
   * </ul>
   * </ds-text-passage>
   */
  @property()
  variant?: "display";

  /**
   * Inverted variation for dark backgrounds
   */
  @property({ type: Boolean })
  inverted?: boolean;

  /**
   * Error state
   */
  @property({ type: Boolean })
  isError?: boolean;

  /**
   * Success state
   */
  @property({ type: Boolean })
  isSuccess?: boolean;

  /**
   * Field note icon name
   */
  @property()
  iconName?: string;

  /**
   * Select input querySelector
   */
  @query("select")
  field!: HTMLSelectElement;

  /**
   * Get all select option elements
   */
  @queryAll("option")
  selectOptions: HTMLOptionElement[];

  /**
   * Selected item value
   */
  private selectedItem: string;

  firstUpdated() {
    super.connectedCallback();

    this.selectOptions.forEach((item) => {
      if (item.selected === true) {
        this.selectedItem = item.value;
      }
    });

    this.defaultValue = this.selectedItem
      ? this.selectedItem
      : this.selectOptions[0].value;

    this.fieldId = this.fieldId ?? "";

    if (this.fieldNote) {
      this.ariaDescribedBy = this.ariaDescribedBy ?? "";
    }
    this.setFormData();
  }

  handleChange(event: Event) {
    const select = event.target as HTMLSelectElement;
    this.value = select.value;
    console.log("event", this.value);
    this.dispatchEvent(new Event("change"));
  }

  /**
   * Set form data
   * 1) Set the element internals to the selected item value if it exists, otherwise the default selected item is the first one
   */
  private setFormData() {
    this.selectedItem
      ? this.internals.setFormValue(this.selectedItem)
      : this.internals.setFormValue(this.defaultValue.toString());
  }

  render() {
    //  console.log(this.errors);

    const classes = {
      "pulse-c-select-field": true,
      "pulse-c-select-field--display": this.variant === "display",
      "pulse-c-select-field--inverted": this.inverted === true,
      "pulse-is-error": !!this.isError,
      "pulse-is-success": !!this.isSuccess,
    };

    return html`
      <div class="$${classMap(classes)}">
        <label
          class="pulse-c-select-field__label"
          for="${ifDefined(this.fieldId)}"
        >
          ${this.label}
        </label>

        <div class="pulse-c-select-field__body">
          <select
            class="pulse-c-select-field__input"
            id="${ifDefined(this.fieldId)}"
            name="${ifDefined(this.name)}"
            value="${ifDefined(this.value)}"
            ?required="${this.required}"
            ?disabled="${this.disabled}"
            aria-describedby="${ifDefined(this.ariaDescribedBy)}"
            @change="${this.handleChange}"
          >
            ${this.items.map((item: ItemType) => {
              if (item.optGroupLabel) {
                return html`<optgroup label="${item.optGroupLabel}">
                  ${item.options?.map((option: OptionType) => {
                    return html` <option
                      value="${option.value}"
                      .selected=${option?.selected === true}
                    >
                      ${option.label}
                    </option>`;
                  })}
                </optgroup>`;
              } else {
                return html`<option value="${ifDefined(item.value)}">
                  ${item.label}
                </option>`;
              }
            })}
          </select>
        </div>

        ${this.fieldNote &&
        html`<ds-field-note
          id=${ifDefined(this.ariaDescribedBy)}
          iconName=${ifDefined(this.iconName)}
          ?isSuccess=${this.isSuccess}
          ?isError=${this.isError}
          ?inverted=${this.inverted}
        >
          ${this.fieldNote}
        </ds-field-note> `}
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-select-field": PulseSelectField;
  }
}
