import { Component } from "../core/Component.js";

export class WelcomeCarousel extends Component {
  constructor(root) {
    super(root);
    this.photos = [
      "Bayanihang QC volunteers gathered together",
      "Volunteers working together",
      "Volunteers serving the community",
    ];
    this.autplayDelay = 4000;
  }

  mount() {
    this.reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

    this.eyebrow = this.root.querySelector(".welcome__copy .eyebrow");
    this.title = this.root.querySelector(".welcome h1");
    this.description = this.root.querySelector(".welcome__description");
    this.buttons = this.root.querySelector(".welcome .button-row");
    this.heading = this.root.querySelector(".welcome-carousel__heading");
    this.footer = this.root.querySelector(".welcome-carousel__footer");
    this.carousel = this.root.querySelector(".welcome-carousel");
    this.viewport = this.root.querySelector(".welcome-carousel__viewport");
    this.track = this.root.querySelector(".welcome-carousel__track");
    this.slides = Array.from(this.root.querySelectorAll(".welcome-carousel__slide"));
    this.cards = Array.from(this.root.querySelectorAll(".welcome-carousel__card"));
    this.arrows = Array.from(this.root.querySelectorAll(".welcome-carousel__arrow"));
    this.cursor = this.root.querySelector(".welcome-carousel__cursor");
    this.status = this.root.querySelector(".welcome-carousel__status");
    this.currentCounter = this.root.querySelector(".welcome-carousel__index span");

    if (!this.track || !this.slides.length) return;

    this.index = 3;
    this.loopIndex = null;
    this.animating = false;
    this.dragStart = null;
    this.dragOffset = 0;
    this.active = false;
    this.hasPlayed = false;
    this.ready = false;
    this.autoplayPaused = false;
    this.autoplayTimer = null;

    window.gsap.set(this.track, { x: this._getOffset(this.index) });
    this._setCardStates();
    this._updateStatus();

    this._bind();
  }

  _getOffset(index) {
    return -this.slides[index].offsetLeft;
  }

  _setCardStates(animate = false) {
    this.slides.forEach((slide, i) => {
      const active = i === this.index;
      const next1 = i === this.index + 1;
      const next2 = i === this.index + 2;
      const options = {
        scale: active ? 1 : next1 ? .96 : .92,
        rotationY: active ? 0 : next1 ? -3 : next2 ? -5 : 0,
        duration: animate && !this.reduceMotion ? .48 : 0,
        ease: "power3.out",
        overwrite: "auto",
      };
      if (this.ready) options.opacity = active ? 1 : next1 ? .65 : next2 ? .42 : .25;
      if (animate && !this.reduceMotion) window.gsap.to(slide, options);
      else window.gsap.set(slide, options);
    });
  }

  _updateStatus() {
    const photoIndex = ((this.index - 3) % 3 + 3) % 3;
    this.currentCounter.textContent = `0${photoIndex + 1}`;
    this.status.textContent = `Photo ${photoIndex + 1} of 3: ${this.photos[photoIndex]}`;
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
        this._moveCarousel(1, true);
      }
    }, this.autplayDelay);
  }

  _resetAutoplay() {
    this._stopAutoplay();
    this._startAutoplay();
  }

  _moveCarousel(direction, isAuto = false) {
    if (this.animating) return;
    if (!isAuto) this._resetAutoplay();

    let destination = this.index + direction;
    this.loopIndex = null;
    if (destination < 3) {
      destination = 2;
      this.loopIndex = 5;
    } else if (destination > 5) {
      destination = 6;
      this.loopIndex = 3;
    }

    this.animating = true;
    this.index = destination;
    this.dragOffset = 0;
    this._updateStatus();
    this._setCardStates(true);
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
          this._setCardStates(false);
        }
        this.animating = false;
      },
    });
  }

  _settleDrag() {
    if (this.dragStart === null) return;
    const distance = this.dragOffset;
    this.dragStart = null;
    this.dragOffset = 0;
    this.viewport.classList.remove("is-dragging");
    if (Math.abs(distance) > 45) this._moveCarousel(distance < 0 ? 1 : -1);
    else {
      window.gsap.to(this.track, { x: this._getOffset(this.index), duration: this.reduceMotion ? 0 : .3, ease: "power2.out" });
      this._resetAutoplay();
    }
  }

  _enter() {
    if (this.active) {
      this._startAutoplay();
      return;
    }
    this.active = true;
    if (this.hasPlayed) {
      this._startAutoplay();
      return;
    }
    this.hasPlayed = true;
    this.ready = false;
    window.gsap.set(this.track, { x: this._getOffset(this.index) });

    if (this.reduceMotion) {
      this.ready = true;
      window.gsap.set([this.eyebrow, this.title, this.description, this.buttons, this.heading, this.footer], { autoAlpha: 1, y: 0 });
      window.gsap.set(this.slides, { autoAlpha: 1, y: 0 });
      this._setCardStates(false);
      return;
    }

    window.gsap.set(this.slides, { autoAlpha: 0, y: 48 });
    const introTimeline = window.gsap.timeline({ defaults: { ease: "power3.out" } });
    introTimeline
      .fromTo(this.eyebrow, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: .5 }, 0)
      .fromTo(this.title, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: .68 }, .12)
      .fromTo(this.description, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: .62 }, .27)
      .fromTo(this.buttons, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: .5 }, .46)
      .fromTo(this.heading, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: .5 }, .34)
      .fromTo(this.slides, { autoAlpha: 0, y: 48 }, { autoAlpha: 1, y: 0, duration: .72, stagger: .11 }, .5)
      .fromTo(this.footer, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .45 }, .92)
      .add(() => {
        this.ready = true;
        this._setCardStates(true);
        this._startAutoplay();
      });
  }

  _leave() {
    this.active = false;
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

    this._on(this.viewport, "pointerup", () => this._settleDrag());
    this._on(this.viewport, "pointercancel", () => this._settleDrag());
    this._on(this.viewport, "pointerleave", () => {
      if (!this.reduceMotion) window.gsap.to(this.cursor, { autoAlpha: 0, scale: .85, duration: .18, overwrite: "auto" });
    });

    this._on(this.carousel, "pointerenter", () => {
      this.autoplayPaused = true;
      this._stopAutoplay();
    });
    this._on(this.carousel, "pointerleave", () => {
      this.autoplayPaused = false;
      this._startAutoplay();
    });
    this._on(this.carousel, "focusin", () => {
      this.autoplayPaused = true;
      this._stopAutoplay();
    });
    this._on(this.carousel, "focusout", (event) => {
      if (!this.carousel.contains(event.relatedTarget)) {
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
        this._moveCarousel(event.key === "ArrowLeft" ? -1 : 1);
      }
    });

    const prevArrow = this.root.querySelector(".welcome-carousel__arrow--previous");
    const nextArrow = this.root.querySelector(".welcome-carousel__arrow--next");
    if (prevArrow) this._on(prevArrow, "click", () => this._moveCarousel(-1));
    if (nextArrow) this._on(nextArrow, "click", () => this._moveCarousel(1));

    this.cards.forEach((card) => {
      this._on(card, "pointerenter", () => {
        if (!this.reduceMotion) window.gsap.to(card, { scale: 1.035, duration: .32, ease: "power3.out", overwrite: "auto" });
      });
      this._on(card, "pointerleave", () => {
        window.gsap.to(card, { scale: 1, duration: this.reduceMotion ? 0 : .32, ease: "power3.out", overwrite: "auto" });
      });
    });

    this._bindArrowStates(this.arrows);

    this._on(window, "resize", () => {
      window.gsap.killTweensOf(this.track);
      if (this.loopIndex !== null) {
        this.index = this.loopIndex;
        this.loopIndex = null;
        this._updateStatus();
      }
      this.animating = false;
      this.dragStart = null;
      this.dragOffset = 0;
      this.viewport.classList.remove("is-dragging");
      window.gsap.set(this.track, { x: this._getOffset(this.index) });
      this._setCardStates(false);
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
}
