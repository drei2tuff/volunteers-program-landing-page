import { Component } from "./Component.js";
import { Navigation } from "../components/Navigation.js";
import { HeroCarousel } from "../components/HeroCarousel.js";
import { ProgramTabs } from "../components/ProgramTabs.js";
import { BookingFlow } from "../components/BookingFlow.js";
import { EventCalendar } from "../components/EventCalendar.js";
import { WelcomeCarousel } from "../components/WelcomeCarousel.js";
import { FlowmotionCarousel } from "../components/FlowmotionCarousel.js";
import { DepartmentLogos } from "../components/DepartmentLogos.js";
import { ImpactSlider } from "../components/ImpactSlider.js";
import { PartnerLogos } from "../components/PartnerLogos.js";
import { ScrollReveal } from "../components/ScrollReveal.js";

export class App {
  constructor() {
    this.components = [];
  }

  mount() {
    window.gsap.registerPlugin(window.ScrollTrigger);
    const roots = {
      navigation: document.querySelector(".navigation"),
      heroCarousel: document.querySelector(".hero-carousel"),
      programTabs: document.querySelector(".program-tabs"),
      bookingFlow: document.querySelector("#bookingModal"),
      eventCalendar: document.querySelector("#calendar"),
      welcomeCarousel: document.querySelector(".welcome"),
      flowmotionCarousel: document.querySelector(".programs-flowmotion__stage"),
      departmentLogos: document.querySelector(".departments") || document.body,
      impactSlider: document.querySelector(".why-volunteer"),
      partnerLogos: document.querySelector(".partners"),
    };

    this.components = [];

    if (roots.navigation) {
      const nav = new Navigation(roots.navigation);
      nav.mount();
      this.components.push(nav);
    }

    if (roots.heroCarousel) {
      const hero = new HeroCarousel(roots.heroCarousel);
      hero.mount();
      this.components.push(hero);
    }

    if (roots.programTabs) {
      const tabs = new ProgramTabs(roots.programTabs);
      tabs.mount();
      this.components.push(tabs);
    }

    if (roots.bookingFlow) {
      const booking = new BookingFlow(roots.bookingFlow);
      booking.mount();
      this.components.push(booking);
    }

    if (roots.eventCalendar) {
      const calendar = new EventCalendar(roots.eventCalendar);
      calendar.mount();
      this.components.push(calendar);
    }

    if (roots.welcomeCarousel) {
      const welcome = new WelcomeCarousel(roots.welcomeCarousel);
      welcome.mount();
      this.components.push(welcome);
    }

    if (roots.flowmotionCarousel) {
      const flow = new FlowmotionCarousel(roots.flowmotionCarousel);
      flow.mount();
      this.components.push(flow);
    }

    if (roots.departmentLogos) {
      const dept = new DepartmentLogos(roots.departmentLogos);
      dept.mount();
      this.components.push(dept);
    }

    if (roots.impactSlider) {
      const impact = new ImpactSlider(roots.impactSlider);
      impact.mount();
      this.components.push(impact);
    }

    if (roots.partnerLogos) {
      const partners = new PartnerLogos(roots.partnerLogos);
      partners.mount();
      this.components.push(partners);
    }

    const scrollReveal = new ScrollReveal(document.body);
    scrollReveal.mount();
    this.components.push(scrollReveal);
  }

  unmount() {
    for (const comp of this.components) {
      comp.unmount();
    }
    this.components = [];
  }
}

document.addEventListener("DOMContentLoaded", () => {
  const app = new App();
  app.mount();
  window.__app = app;
});
