import { Component } from "../core/Component.js";

export class DepartmentLogos extends Component {
  mount() {
    this.reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.logos = Array.from(this.root.querySelectorAll(".department-logo"));
    this.pool = [
      { src: "assets/Quezon City Public Library.png", alt: "Quezon City Public Library" },
      { src: "assets/Barangay and Community Relations Department.png", alt: "Barangay and Community Relations Department" },
      { src: "assets/Department of Sanitation and Cleanup Works of Quezon City.png", alt: "Department of Sanitation and Cleanup Works of Quezon City" },
      { src: "assets/Quezon City Fire District.png", alt: "Quezon City Fire District" },
      { src: "assets/Quezon City Sports Development Office.png", alt: "Quezon City Sports Development Office" },
      { src: "assets/Quezon City Tourism Department.png", alt: "Quezon City Tourism Department" },
      { src: "assets/SSDD.png", alt: "Social Services Development Department" },
    ];

    if (this.logos.length !== 6 || this.reduceMotion) return;

    this.pool.forEach((logo) => {
      const preload = new Image();
      preload.src = logo.src;
    });

    this.activeLogos = this.pool.slice(0, 6);
    this.queuedLogo = this.pool[6];
    this.slotStepDelaysMs = [1200, 1200, 1200, 1200, 1200, 2000];
    this.timers = [];
    this.timers.push(window.setTimeout(() => this._swapSlot(0), 1200));
  }

  _swapSlot(slotIndex) {
    const run = () => {
      if (document.hidden) {
        this.timers.push(window.setTimeout(run, 1000));
        return;
      }
      const logoImage = this.logos[slotIndex];
      if (!logoImage) return;
      const incoming = this.queuedLogo;
      const outgoing = this.activeLogos[slotIndex];
      logoImage.classList.add("is-fading");
      this.timers.push(window.setTimeout(() => {
        logoImage.src = incoming.src;
        logoImage.alt = incoming.alt;
        this.activeLogos[slotIndex] = incoming;
        this.queuedLogo = outgoing;
        window.requestAnimationFrame(() => {
          window.requestAnimationFrame(() => {
            logoImage.classList.remove("is-fading");
          });
        });
        const nextSlotIndex = (slotIndex + 1) % this.logos.length;
        this.timers.push(window.setTimeout(() => this._swapSlot(nextSlotIndex), this.slotStepDelaysMs[slotIndex]));
      }, 500));
    };
    this.timers.push(window.setTimeout(run, 0));
  }

  unmount() {
    if (this.timers) this.timers.forEach((timer) => window.clearTimeout(timer));
    super.unmount();
  }
}
