import { Component } from "../core/Component.js";

export class HeroCarousel extends Component {
  mount() {
    const slides = Array.from(this.root.querySelectorAll(".hero-carousel__slide"));
    const dots = Array.from(this.root.querySelectorAll(".hero-carousel__dot"));
    const status = this.root.querySelector(".hero-carousel__status");
    const previous = this.root.querySelector(".hero-carousel__arrow--previous");
    const next = this.root.querySelector(".hero-carousel__arrow--next");

    if (!slides.length || !dots.length) return;

    const banner = this.root.closest(".hero") || this.root;
    const autoplayDelay = 6000;

    let index = 0;
    let timer = null;
    let focused = false;
    let hovered = false;

    const updateSlide = (nextIndex, announce = false) => {
      index = (nextIndex + slides.length) % slides.length;

      slides.forEach((slide, i) => {
        const active = i === index;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", String(!active));
        if (active) slide.removeAttribute("inert");
        else slide.setAttribute("inert", "");
      });

      dots.forEach((dot, i) => {
        const active = i === index;
        dot.classList.toggle("is-active", active);
        if (active) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });

      if (announce && status) status.textContent = `Slide ${index + 1} of ${slides.length}`;
    };

    const stopAutoplay = () => {
      window.clearTimeout(timer);
      timer = null;
    };

    const scheduleAutoplay = () => {
      stopAutoplay();
      if (focused || hovered || document.hidden) return;

      timer = window.setTimeout(() => {
        updateSlide(index + 1);
        scheduleAutoplay();
      }, autoplayDelay);
    };

    const navigate = (nextIndex) => {
      updateSlide(nextIndex, true);
      scheduleAutoplay();
    };

    const onPrevClick = () => navigate(index - 1);
    const onNextClick = () => navigate(index + 1);
    const onDotClick = (event, dotIndex) => navigate(dotIndex);

    const onFocusIn = () => {
      focused = true;
      stopAutoplay();
    };

    const onFocusOut = (event) => {
      if (!this.root.contains(event.relatedTarget)) {
        focused = false;
        scheduleAutoplay();
      }
    };

    const onPointerEnter = () => {
      hovered = true;
      stopAutoplay();
    };

    const onPointerLeave = () => {
      hovered = false;
      scheduleAutoplay();
    };

    const onVisibilityChange = scheduleAutoplay;

    this._on(previous, "click", onPrevClick);
    this._on(next, "click", onNextClick);

    dots.forEach((dot, dotIndex) => {
      this._on(dot, "click", () => onDotClick(null, dotIndex));
    });

    this._on(this.root, "focusin", onFocusIn);
    this._on(this.root, "focusout", onFocusOut);
    this._on(banner, "pointerenter", onPointerEnter);
    this._on(banner, "pointerleave", onPointerLeave);
    this._on(document, "visibilitychange", onVisibilityChange);

    updateSlide(index);
    scheduleAutoplay();
  }
}
