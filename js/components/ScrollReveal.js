import { Component } from "../core/Component.js";

export class ScrollReveal extends Component {
  mount() {
    this.reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (this.reduceMotion) return;

    this._revealActivitiesCalendar();
    this._revealHowTo();
  }

  _revealActivitiesCalendar() {
    const section = document.querySelector(".activities-calendar");
    if (!section) return;
    const heading = section.querySelector(".section-heading");
    const filterButtons = Array.from(section.querySelectorAll(".calendar-filter"));
    const panel = section.querySelector(".calendar-wrapper");

    const timeline = window.gsap.timeline({
      scrollTrigger: { trigger: section, start: "top 78%", once: true },
      defaults: { ease: "power3.out" },
    });

    timeline
      .fromTo(heading, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: .65 })
      .fromTo(filterButtons, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: .42, stagger: .06 }, "-=.32")
      .fromTo(panel, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: .68 }, "-=.2");
  }

  _revealHowTo() {
    const section = document.querySelector(".how-to");
    if (!section) return;
    const glow = section.querySelector(".section-glow--mint");
    const blobLeft = section.querySelector(".how-to__blob--left");
    const blobRight = section.querySelector(".how-to__blob--right");
    const eyebrow = section.querySelector(".section-heading--green .eyebrow");
    const title = section.querySelector(".section-heading--green h2");
    const description = section.querySelector(".section-heading--green > p:last-child");
    const steps = Array.from(section.querySelectorAll(".step"));
    const stepIcons = Array.from(section.querySelectorAll(".step > img"));
    const cta = section.querySelector(".how-to__inner > .button");

    let played = false;
    const reveal = () => {
      if (played) return;
      played = true;
      window.gsap.timeline({ defaults: { ease: "power3.out" } })
        .to(blobLeft, { autoAlpha: 1, x: 0, y: 0, duration: .75 }, 0)
        .to(blobRight, { autoAlpha: 1, x: 0, y: 0, duration: .75 }, 0)
        .to(eyebrow, { autoAlpha: 1, y: 0, duration: .45 }, 0)
        .to(title, { autoAlpha: 1, y: 0, duration: .6 }, .1)
        .to(description, { autoAlpha: 1, y: 0, duration: .56 }, .22)
        .to(steps, { autoAlpha: 1, y: 0, scale: 1, duration: .6, stagger: .11 }, .34)
        .to(stepIcons, { scale: 1, rotation: 0, duration: .6, stagger: .11, ease: "back.out(1.7)" }, .38)
        .to(cta, { autoAlpha: 1, y: 0, duration: .5 }, .74);
    };

    if (blobLeft) window.gsap.set(blobLeft, { autoAlpha: 0, x: -32, y: 32 });
    if (blobRight) window.gsap.set(blobRight, { autoAlpha: 0, x: 32, y: 32 });
    window.gsap.set([eyebrow, title, description, cta], { autoAlpha: 0, y: 24 });
    window.gsap.set(steps, { autoAlpha: 0, y: 32, scale: .96 });
    window.gsap.set(stepIcons, { scale: .72, rotation: -8 });

    window.ScrollTrigger.create({
      trigger: section,
      start: "top 75%",
      onEnter: reveal,
      onEnterBack: reveal,
    });

    if (glow) {
      window.gsap.fromTo(glow, { yPercent: -6, scale: .98 }, {
        yPercent: 8,
        scale: 1.04,
        ease: "none",
        scrollTrigger: { trigger: section, start: "top bottom", end: "bottom top", scrub: true },
      });
    }
  }
}
