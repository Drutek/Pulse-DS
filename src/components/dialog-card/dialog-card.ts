import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property, state, query } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import "../text-passage/text-passage";
import "../heading/heading";
import style from "./dialog-card.scss?inline";

@customElement("pulse-dialog-card")
export class PulseDialogCard extends LitElement {
  static styles = unsafeCSS(style);

  @property({ type: String })
  title: string;

  @state()
  private isAtBottom = false;

  @state()
  private isScrollable = false;

  @query(".inner-content")
  private innerContent!: HTMLElement;

  handleScroll(event: Event) {
    const target = event.target as HTMLElement;
    const isAtBottom =
      target.scrollHeight - target.scrollTop === target.clientHeight;

    this.isAtBottom = isAtBottom;
  }

  async firstUpdated() {
    await this.updateComplete;
    this.isScrollable =
      this.innerContent.scrollHeight > this.innerContent.clientHeight;
  }

  render() {
    console.log("render");
    const classes = {
      "pulse-c-dialog-card": true,
      "pulse-c-dialog-card--scroll-at-bottom": this.isAtBottom,
      "pulse-c-dialog-card--scrollable": this.isScrollable,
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
          <div class="inner-content" @scroll="${this.handleScroll}">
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
