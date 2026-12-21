import { Component } from "../core/Component.js";

export class Navigation extends Component {
  mount() {
    const toggle = this.root.querySelector(".menu-toggle");
    const menu = this.root.querySelector(".navigation__menu");

    if (!toggle || !menu) return;

    const onToggleClick = () => {
      const isExpanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!isExpanded));
      menu.classList.toggle("is-open", !isExpanded);
    };

    const onMenuClick = (event) => {
      if (event.target.closest("a")) {
        toggle.setAttribute("aria-expanded", "false");
        menu.classList.remove("is-open");
      }
    };

    this._on(toggle, "click", onToggleClick);
    this._on(menu, "click", onMenuClick);
  }
}
