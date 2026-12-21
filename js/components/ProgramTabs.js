import { Component } from "../core/Component.js";

export class ProgramTabs extends Component {
  mount() {
    const tabs = Array.from(this.root.querySelectorAll(".program-tab"));
    const cards = Array.from(document.querySelectorAll(".event-card"));

    if (!tabs.length || !cards.length) return;

    const onTabClick = (event) => {
      const tab = event.target.closest(".program-tab");
      if (!tab || !tabs.includes(tab)) return;

      const filter = tab.dataset.filter;

      tabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle("is-active", active);
        item.setAttribute("aria-pressed", String(active));
      });

      cards.forEach((card) => {
        card.hidden = filter !== "all" && card.dataset.program !== filter;
      });
    };

    this._on(this.root, "click", onTabClick);
  }
}
