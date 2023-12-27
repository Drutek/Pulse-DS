import { LitElement, html, unsafeCSS } from "lit";
import { customElement, query, state, property } from "lit/decorators.js";
import { classMap } from "lit/directives/class-map.js";

import style from "./accordion-panel.scss?inline";

@customElement("pulse-accordion-panel")
export class PulseAccordionPanel extends LitElement {
  static styles = unsafeCSS(style);

  @property()
  size: "standard" | "small" = "standard";

  @property({ type: String })
  noContent = "No content available";

  @query("slot:not([name])")
  defaultSlot!: HTMLSlotElement;

  @query("details")
  details!: HTMLDetailsElement;

  @query("summary")
  summary!: HTMLElement;

  @state()
  isOpen = false;

  @state()
  isAnimating = false;

  @state()
  animation!: Animation;

  @state()
  hasContentSlot = false;

  handleClick(event: PointerEvent): void {
    event.preventDefault();
    this.toggle();
  }

  open() {
    const event = new Event("accordion-open", {
      bubbles: true,
      composed: true,
    });
    this.dispatchEvent(event);
    this.details.open = true;
    const startHeight = this.summary.scrollHeight + "px";
    const endHeight = this.details.scrollHeight + "px";
    this.isOpen = true;
    this.animation = this.animatePanel(startHeight, endHeight);
    this.animation.onfinish = () => {
      this.isAnimating = false;
    };
  }

  close() {
    if (this.isAnimating) return;
    const startHeight = this.details.scrollHeight + "px";
    const endHeight = this.summary.scrollHeight + "px";
    this.animation = this.animatePanel(startHeight, endHeight);
    this.isOpen = false;
    this.animation.onfinish = () => {
      this.details.open = false;
      this.isAnimating = false;
    };
  }

  private toggle() {
    if (this.isOpen) {
      this.close();
      return;
    }

    this.open();
  }

  private animatePanel(startHeight: string, endHeight: string): Animation {
    const keyframes = [
      {
        height: startHeight,
      },
      {
        height: endHeight,
      },
    ] as Keyframe[];

    const timing = {
      duration: 250,
      iterations: 1,
      easing: "ease-out",
    } as KeyframeAnimationOptions;
    this.isAnimating = true;
    return this.details.animate(keyframes, timing);
  }

  firstUpdated() {
    this.hasContentSlot = this.assignedTemplateSlots();
  }

  // Method to check if the slot is empty
  assignedTemplateSlots() {
    const availableSlot = this.defaultSlot;
    if (availableSlot) {
      return availableSlot.assignedNodes({ flatten: true })?.some((n) => {
        return n.nodeName !== "#text";
      });
    }
    return false;
  }

  render() {
    const classes = {
      "pulse-c-accordion-panel": true,
      "pulse-c-accordion-panel--open": this.isOpen,
      "pulse-c-accordion-panel--animating": this.isAnimating,
      [`pulse-c-accordion-panel--${this.size}`]: true,
    };

    const toggleSvg = () =>
      html`<svg
        class="pulse-c-accordion-panel__arrow-image"
        width="24"
        height="24"
        viewBox="0 0 24 24"
      >
        <path d="M7.41,8.58L12,13.17L16.59,8.58L18,10L12,16L6,10L7.41,8.58Z" />
      </svg>`;

    return html`
      <details class="${classMap(classes)}">
        <summary
          class="pulse-c-accordion-panel__summary"
          @click="${this.handleClick}"
        >
          <slot name="heading"></slot>
          <span
            class="pulse-c-accordion-panel__arrow ${this.isOpen
              ? "open"
              : "closed"}"
            >${toggleSvg()}
          </span>
        </summary>
        <div class="pulse-c-accordion-panel__content">
          <slot></slot>
          ${!this.hasContentSlot ? html`<p>${this.noContent}</p>` : ``}
        </div>
      </details>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    "pulse-accordion-panel": PulseAccordionPanel;
  }
}
