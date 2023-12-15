import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import "../heading/heading";
import "../icon/icon";
import "../button/button";

import style from "./toast.scss?inline";

@customElement("pulse-toast")
export class PulseToast extends LitElement {
  static styles = unsafeCSS(style);

  @property({ type: String })
  title: string;

  @property({ type: Boolean })
  isDismissable: boolean = false;

  @property({ type: Number })
  duration: number = 5000;

  @property({ type: Boolean })
  autoDismiss: boolean = false;
  @property({ type: String })
  position:
    | "top-left"
    | "top-right"
    | "bottom-left"
    | "bottom-right"
    | "static" = "top-right";

  connectedCallback(): void {
    super.connectedCallback();
    if (this.autoDismiss) {
      setTimeout(() => {
        this.remove();
      }, this.duration);
    }
  }
  dismiss() {
    this.remove();
  }

  render() {
    const classes = {
      "pulse-c-toast": true,
      "pulse-c-toast--dismissable": this.isDismissable,
      "pulse-c-toast--auto-dismiss": this.autoDismiss,
      "pulse-c-toast--top-left": this.position === "top-left",
      "pulse-c-toast--top-right": this.position === "top-right",
      "pulse-c-toast--bottom-left": this.position === "bottom-left",
      "pulse-c-toast--bottom-right": this.position === "bottom-right",
      "pulse-c-toast--static": this.position === "static",
    };
    return html`<div
      role="alert"
      aria-live="polite"
      aria-atomic="true"
      class="${classMap(classes)}"
    >
      <div class="pulse-c-toast__header">
        <pulse-heading variant="title-xs" tagname="h2"
          >${this.title}</pulse-heading
        >
      </div>
      <div class="pulse-c-toast__body">
        <slot></slot>
      </div>
      ${this.isDismissable
        ? html`<div class="pulse-c-toast__actions">
            <pulse-button
              @click=${this.dismiss}
              variant="bare"
              size="small"
              ariaLabel="Dismiss"
              ><pulse-icon icon="close" slot="icon"></pulse-icon
            ></pulse-button>
          </div>`
        : ""}
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-toast": PulseToast;
  }
}
