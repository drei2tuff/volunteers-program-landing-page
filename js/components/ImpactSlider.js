import { Component } from "../core/Component.js";

export class ImpactSlider extends Component {
  constructor(root) {
    super(root);
    this.cardCount = 4;
    this.autplayDelay = 4000;
  }

  mount() {
    this.reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    this.ambient = this.root.querySelector(".why-volunteer__ambient");
    this.eyebrow = this.root.querySelector(".why-volunteer__eyebrow");
    this.title = this.root.querySelector(".why-volunteer__title");
    this.description = this.root.querySelector(".why-volunteer__intro");
    this.cta = this.root.querySelector(".why-volunteer__cta");
    this.visualHeading = this.root.querySelector(".why-volunteer__visual-heading");
    this.footer = this.root.querySelector(".impact-slider__footer");
    this.viewport = this.root.querySelector(".impact-slider__viewport");
    this.track = this.root.querySelector(".impact-slider__track");
    this.slides = Array.from(this.root.querySelectorAll(".impact-slider__slide"));
    this.cards = Array.from(this.root.querySelectorAll(".impact-slider__card"));
    this.arrows = Array.from(this.root.querySelectorAll(".impact-slider__arrow"));
    this.cursor = this.root.querySelector(".impact-slider__cursor");
    this.slider = this.root.querySelector(".impact-slider");
    this.status = this.root.querySelector(".impact-slider__status");
    this.currentCounter = this.root.querySelector(".why-volunteer__visual-index span");

    if (!this.track || !this.slides.length) return;

    this.index = this.cardCount;
    this.dragStart = null;
    this.dragOffset = 0;
    this.animating = false;
    this.loopIndex = null;
    this.autoplayTimer = null;
    this.autoplayPaused = false;
    this.active = false;
    this.hasPlayed = false;
    this.ready = false;
    this.ambientTween = null;

    this._bind();
  }

  _getOffset(index) {
    return -this.slides[index].offsetLeft;
  }

  _updateStatus() {
    const cardIndex = ((this.index - this.cardCount) % this.cardCount + this.cardCount) % this.cardCount;
    const caption = this.slides[cardIndex + this.cardCount].querySelector("figcaption");
    const description = caption ? caption.textContent.replace(/^\s*0\d\s*/, "").trim() : "";
    this.currentCounter.textContent = `0${cardIndex + 1}`;
    this.status.textContent = `Reason ${cardIndex + 1} of ${this.cardCount}: ${description}`;
  }

  _updateCardStates(animate) {
    this.slides.forEach((slide, i) => {
      const active = i === this.index;
      const next1 = i === this.index + 1;
      const next2 = i === this.index + 2;
      const motion = {
        scale: active ? 1 : next1 ? .96 : .92,
        rotationY: active ? 0 : next1 ? -3 : next2 ? -5 : 0,
        duration: animate && !this.reduceMotion ? .48 : 0,
        ease: "power3.out",
        overwrite: "auto",
      };
      if (this.ready) motion.opacity = active ? 1 : next1 ? .65 : next2 ? .42 : .25;
      if (animate && !this.reduceMotion) window.gsap.to(slide, motion);
      else window.gsap.set(slide, motion);
    });
  }

  _setPosition(animate) {
    const targetX = this._getOffset(this.index) + this.dragOffset;
    if (animate && !this.reduceMotion) {
      window.gsap.to(this.track, { x: targetX, duration: .78, ease: "power3.inOut", overwrite: "auto" });
    } else {
      window.gsap.set(this.track, { x: targetX });
    }
  }

  _updateSliderStatus() {
    this._updateStatus();
    this._updateCardStates(true);
  }

  _stopAutoplay() {
    if (this.autoplayTimer !== null) {
      window.clearInterval(this.autoplayTimer);
      this.autoplayTimer = null;
    }
  }

  _startAutoplay() {
    if (this.reduceMotion || !this.active || this.autoplayPaused || document.hidden || this.autoplayTimer !== null) return;
    this.autoplayTimer = window.setInterval(() => {
      if (!this.animating && this.dragStart === null) {
        this._moveSlider(1, true);
      }
    }, this.autplayDelay);
  }

  _resetAutoplay() {
    this._stopAutoplay();
    this._startAutoplay();
  }

  _moveSlider(direction, isAuto = false) {
    if (this.animating) return;
    if (!isAuto) this._resetAutoplay();

    let destination = this.index + direction;
    this.loopIndex = null;
    if (destination < this.cardCount) {
      destination = this.cardCount - 1;
      this.loopIndex = this.cardCount * 2 - 1;
    } else if (destination > this.cardCount * 2 - 1) {
      destination = this.cardCount * 2;
      this.loopIndex = this.cardCount;
    }

    this.animating = true;
    this.index = destination;
    this.dragOffset = 0;
    this._updateSliderStatus();
    window.gsap.to(this.track, {
      x: this._getOffset(this.index),
      duration: this.reduceMotion ? 0 : .78,
      ease: "power3.inOut",
      overwrite: "auto",
      onComplete: () => {
        if (this.loopIndex !== null) {
          this.index = this.loopIndex;
          this.loopIndex = null;
          window.gsap.set(this.track, { x: this._getOffset(this.index) });
          this._updateStatus();
          this._updateCardStates(false);
        }
        this.animating = false;
      },
    });
  }

  _enter() {
    if (this.active) {
      this.ambientTween?.resume();
      this._startAutoplay();
      return;
    }
    this.active = true;
    this.root.classList.add("is-active");
    if (this.hasPlayed) {
      this.ambientTween?.resume();
      this._startAutoplay();
      return;
    }
    this.hasPlayed = true;
    this.ready = false;
    window.gsap.set(this.track, { x: this._getOffset(this.index) });

    if (this.reduceMotion) {
      this.ready = true;
      window.gsap.set([this.eyebrow, this.title, this.description, this.cta, this.visualHeading, this.footer], { autoAlpha: 1, y: 0 });
      window.gsap.set(this.slides, { autoAlpha: 1, y: 0 });
      this._updateCardStates(false);
      return;
    }

    window.gsap.set(this.slides, { autoAlpha: 0, y: 48 });
    const introTimeline = window.gsap.timeline({ defaults: { ease: "power3.out" } });
    introTimeline
      .fromTo(this.eyebrow, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: .5 }, 0)
      .fromTo(this.title, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: .68 }, .12)
      .fromTo(this.description, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: .62 }, .27)
      .fromTo(this.cta, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: .5 }, .46)
      .fromTo(this.visualHeading, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: .5 }, .34)
      .fromTo(this.slides, { autoAlpha: 0, y: 48 }, { autoAlpha: 1, y: 0, duration: .72, stagger: .11 }, .5)
      .fromTo(this.footer, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .45 }, .92)
      .add(() => {
        this.ready = true;
        this._updateCardStates(true);
        this._startAutoplay();
      });

    this.ambientTween = window.gsap.to(this.ambient, {
      xPercent: -7,
      yPercent: 4,
      scale: 1.04,
      duration: 12,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
    });
  }

  _leave() {
    this.active = false;
    this.ambientTween?.pause();
    this._stopAutoplay();
  }

  _bindArrowStates(arrows) {
    arrows.forEach((arrow) => {
      const setArrowState = (active) => {
        window.gsap.to(arrow, {
          scale: active ? 1.06 : 1,
          backgroundColor: active ? "#064a9b" : "rgba(255, 255, 255, .72)",
          color: active ? "#fff" : "#064a9b",
          boxShadow: active ? "0 8px 20px rgba(6, 74, 155, .24), 0 0 0 4px rgba(0, 78, 201, .12)" : "0 6px 16px rgba(6, 74, 155, .08)",
          duration: this.reduceMotion ? 0 : .2,
          overwrite: "auto",
        });
      };
      this._on(arrow, "pointerenter", () => setArrowState(true));
      this._on(arrow, "pointerleave", () => setArrowState(false));
      this._on(arrow, "focus", () => setArrowState(true));
      this._on(arrow, "blur", () => setArrowState(false));
    });
  }

  _bind() {
    this._on(this.viewport, "pointerdown", (event) => {
      if (event.button !== 0 || this.animating) return;
      this.dragStart = event.clientX;
      this.dragOffset = 0;
      this.viewport.setPointerCapture(event.pointerId);
      this.viewport.classList.add("is-dragging");
      this._stopAutoplay();
      window.gsap.killTweensOf(this.track);
    });

    this._on(this.viewport, "pointermove", (event) => {
      if (event.pointerType === "mouse" && this.finePointer) {
        const bounds = this.viewport.getBoundingClientRect();
        window.gsap.to(this.cursor, {
          x: event.clientX - bounds.left - 42,
          y: event.clientY - bounds.top - 42,
          autoAlpha: 1,
          scale: 1,
          duration: this.reduceMotion ? 0 : .2,
          ease: "power2.out",
          overwrite: "auto",
        });
      }
      if (this.dragStart === null) return;
      this.dragOffset = event.clientX - this.dragStart;
      window.gsap.set(this.track, { x: this._getOffset(this.index) + this.dragOffset });
    });

    this._on(this.viewport, "pointerup", () => this._finishDrag());
    this._on(this.viewport, "pointercancel", () => this._finishDrag());
    this._on(this.viewport, "pointerleave", () => {
      if (!this.reduceMotion) window.gsap.to(this.cursor, { autoAlpha: 0, scale: .85, duration: .18, overwrite: "auto" });
    });

    this._on(this.slider, "pointerenter", () => {
      this.autoplayPaused = true;
      this._stopAutoplay();
    });
    this._on(this.slider, "pointerleave", () => {
      this.autoplayPaused = false;
      this._startAutoplay();
    });
    this._on(this.slider, "focusin", () => {
      this.autoplayPaused = true;
      this._stopAutoplay();
    });
    this._on(this.slider, "focusout", (event) => {
      if (!this.slider.contains(event.relatedTarget)) {
        this.autoplayPaused = false;
        this._startAutoplay();
      }
    });
    this._on(document, "visibilitychange", () => {
      if (document.hidden) this._stopAutoplay();
      else this._startAutoplay();
    });

    this._on(this.viewport, "keydown", (event) => {
      if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
        event.preventDefault();
        this._moveSlider(event.key === "ArrowLeft" ? -1 : 1);
      }
    });

    const prevArrow = this.root.querySelector(".impact-slider__arrow--previous");
    const nextArrow = this.root.querySelector(".impact-slider__arrow--next");
    if (prevArrow) this._on(prevArrow, "click", () => this._moveSlider(-1));
    if (nextArrow) this._on(nextArrow, "click", () => this._moveSlider(1));

    this._bindArrowStates(this.arrows);

    this._on(this.cta, "pointerenter", () => {
      if (!this.reduceMotion) window.gsap.to(this.cta, { y: -3, boxShadow: "0 15px 32px rgba(0, 78, 201, .24)", duration: .24, overwrite: "auto" });
    });
    this._on(this.cta, "pointerleave", () => {
      window.gsap.to(this.cta, { y: 0, boxShadow: "0 10px 24px rgba(0, 78, 201, .18)", duration: this.reduceMotion ? 0 : .24, overwrite: "auto" });
    });

    this._on(window, "resize", () => {
      window.gsap.killTweensOf(this.track);
      if (this.loopIndex !== null) {
        this.index = this.loopIndex;
        this.loopIndex = null;
        this._updateStatus();
        this._updateCardStates(false);
      }
      this.animating = false;
      this.dragOffset = 0;
      window.gsap.set(this.track, { x: this._getOffset(this.index) });
      window.ScrollTrigger.refresh();
    });

    window.ScrollTrigger.create({
      trigger: this.root,
      start: "top 75%",
      end: "bottom 25%",
      onEnter: () => this._enter(),
      onEnterBack: () => this._enter(),
      onLeave: () => this._leave(),
      onLeaveBack: () => this._leave(),
    });
  }

  _finishDrag() {
    if (this.dragStart === null) return;
    const distance = this.dragOffset;
    this.dragStart = null;
    this.dragOffset = 0;
    this.viewport.classList.remove("is-dragging");
    if (Math.abs(distance) > 45) this._moveSlider(distance < 0 ? 1 : -1);
    else {
      this._setPosition(true);
      this._resetAutoplay();
    }
  }
}
