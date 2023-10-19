import { LitElement, html, unsafeCSS } from "lit";
import { customElement, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";
import "../flush-image-layout-container/flush-image-layout-container";
import "../heading/heading";

import style from "./hero.scss?inline";

@customElement("pulse-hero")
export class PulseHero extends LitElement {
  static styles = unsafeCSS(style);

  @property({ type: String })
  title = "Hero Title";

  render() {
    const classes = {
      "pulse-c-hero": true,
    };
    return html`<pulse-flush-image-layout-container
      align="right"
      gap="none"
      class="${classMap(classes)}"
    >
      <div class="pulse-c-hero__body">
        <pulse-heading variant="headline-lg" class="pulse-c-hero__title"
          >${this.title}</pulse-heading
        >
        <div class="pulse-c-hero__content">
          <slot name="content"></slot>
        </div>
        <div class="pulse-c-hero__image">
          <slot name="image" slot="image"></slot>
        </div>
        <div class="pulse-c-hero__actions">
          <slot name="actions"></slot>
        </div>
      </div>
    </pulse-flush-image-layout-container>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-hero": PulseHero;
  }
}
