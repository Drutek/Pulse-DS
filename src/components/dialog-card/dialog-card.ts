import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import "../text-passage/text-passage";
import "../heading/heading";
import style from "./dialog-card.scss?inline";

@customElement("pulse-dialog-card")
export class PulseDialogCard extends LitElement {
  static styles = unsafeCSS(style);

  @property({ type: String })
  title: string;

  render() {
    const classes = {
      "pulse-c-dialog-card": true,
    };
    return html`<div class="${classMap(classes)}">
      <div class="container">
        <div class="avatar">
          <slot name="avatar"></slot>
        </div>
        <div class="content" tabindex="0">
          <pulse-heading variant="title-sm" tagname="h2"
            >${this.title}</pulse-heading
          >
          <div class="inner-content">
            <pulse-text-passage>
              <slot></slot>
            </pulse-text-passage>
          </div>
        </div>
      </div>
    </div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-dialog-card": PulseDialogCard;
  }
}
