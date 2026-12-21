import { Component } from "../core/Component.js";

export class FlowmotionCarousel extends Component {
  mount() {
    this.stage = this.root;
    this.list = this.stage.querySelector(".programs-flowmotion__list");
    this.status = this.stage.querySelector(".programs-flowmotion__status");
    if (!this.list) return;

    this.delay = 4500;
    this.motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    this.timer = null;
    this.hovered = false;
    this.focused = false;

    this._bind();
    this._syncState(false);
    this._scheduleAutoplay();

    this.section = this.stage.closest(".programs-flowmotion");
    this.warmGlow = this.section?.querySelector(".programs-flowmotion__glow--warm");
    this.coolGlow = this.section?.querySelector(".programs-flowmotion__glow--cool");

    if (this.section && !this.motionQuery.matches) {
      window.gsap.fromTo(this.stage, { autoAlpha: 0, y: 36 }, {
        autoAlpha: 1,
        y: 0,
        duration: .75,
        ease: "power3.out",
        clearProps: "transform,opacity,visibility",
        scrollTrigger: { trigger: this.section, start: "top 78%", once: true },
        onComplete: () => this._scheduleAutoplay(),
      });

      if (this.warmGlow) {
        window.gsap.to(this.warmGlow, {
          y: 44,
          ease: "none",
          scrollTrigger: { trigger: this.section, start: "top bottom", end: "bottom top", scrub: true },
        });
      }

      if (this.coolGlow) {
        window.gsap.to(this.coolGlow, {
          y: -44,
          ease: "none",
          scrollTrigger: { trigger: this.section, start: "top bottom", end: "bottom top", scrub: true },
        });
      }
    }
  }

  _syncState(announce = false) {
    const items = Array.from(this.list.querySelectorAll(".programs-flowmotion__item"));
    items.forEach((item, index) => {
      const visual = item.querySelector(".programs-flowmotion__visual");
      const isActive = index === 1;
      const isPreview = index >= 2;
      if (visual) visual.classList.toggle("is-active", isActive);
      if (isPreview) {
        item.setAttribute("role", "button");
        item.setAttribute("tabindex", "0");
        item.removeAttribute("aria-hidden");
      } else {
        item.removeAttribute("role");
        item.setAttribute("tabindex", "-1");
        item.setAttribute("aria-hidden", isActive ? "false" : "true");
      }
    });
    if (announce && this.status && items[1]) {
      const title = items[1].querySelector(".programs-flowmotion__title");
      if (title) this.status.textContent = `Showing ${title.textContent.trim()}`;
    }
  }

  _stopAutoplay() {
    window.clearTimeout(this.timer);
    this.timer = null;
  }

  _scheduleAutoplay() {
    this._stopAutoplay();
    if (this.hovered || this.focused || document.hidden || this.motionQuery.matches) return;
    this.timer = window.setTimeout(() => {
      this._advance(1, false);
    }, this.delay);
  }

  _advance(steps = 1, announce = true) {
    const items = Array.from(this.list.querySelectorAll(".programs-flowmotion__item"));
    if (items.length < 2) return;
    const count = ((steps % items.length) + items.length) % items.length;
    const movedItems = [];
    for (let i = 0; i < count; i += 1) {
      const first = this.list.firstElementChild;
      first.classList.add("is-entering-queue");
      this.list.appendChild(first);
      movedItems.push(first);
    }
    void this.list.offsetWidth;
    window.requestAnimationFrame(() => {
      movedItems.forEach((item) => item.classList.remove("is-entering-queue"));
    });
    this._syncState(announce);
    this._scheduleAutoplay();
  }

  _bind() {
    this._on(this.list, "click", (event) => {
      const clickedItem = event.target.closest(".programs-flowmotion__item");
      if (!clickedItem) return;
      const items = Array.from(this.list.querySelectorAll(".programs-flowmotion__item"));
      const index = items.indexOf(clickedItem);
      if (index >= 2) this._advance(index - 1, true);
    });

    this._on(this.list, "keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const focusedItem = event.target.closest(".programs-flowmotion__item");
      if (!focusedItem) return;
      const items = Array.from(this.list.querySelectorAll(".programs-flowmotion__item"));
      const index = items.indexOf(focusedItem);
      if (index >= 2) {
        event.preventDefault();
        this._advance(index - 1, true);
      }
    });

    this._on(this.stage, "mouseenter", () => {
      this.hovered = true;
      this._stopAutoplay();
    });
    this._on(this.stage, "mouseleave", () => {
      this.hovered = false;
      this._scheduleAutoplay();
    });
    this._on(this.stage, "focusin", () => {
      this.focused = true;
      this._stopAutoplay();
    });
    this._on(this.stage, "focusout", (event) => {
      if (!this.stage.contains(event.relatedTarget)) {
        this.focused = false;
        this._scheduleAutoplay();
      }
    });
    this._on(document, "visibilitychange", () => {
      if (document.hidden) this._stopAutoplay();
      else this._scheduleAutoplay();
    });

    if (typeof this.motionQuery.addEventListener === "function") {
      this._on(this.motionQuery, "change", () => {
        if (this.motionQuery.matches) this._stopAutoplay();
        else this._scheduleAutoplay();
      });
    }
  }
}
