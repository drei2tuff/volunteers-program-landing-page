import { Component } from "../core/Component.js";

export class PartnerLogos extends Component {
  mount() {
    this.reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    this.section = this.root;
    this.grid = this.section.querySelector(".partner-grid");
    this.copy = this.section.querySelector(".partners__copy");
    if (!this.grid || !this.copy) return;

    this.title = this.copy.querySelector("h2");
    this.description = this.copy.querySelector("p");
    this.logoAssets = [
      { src: "assets/National-Volunteer.svg" },
      { src: "assets/PartnerShip.svg" },
      { src: "assets/Vps-Partner-1 .svg" },
      { src: "assets/Vps-Partner-2 .svg" },
      { src: "assets/Vps-Partner-DSWD.svg" },
      { src: "assets/Vps-Partner-association.svg" },
      { src: "assets/Vps-Partner-gaming.svg" },
      { src: "assets/Vps-Partner-global.svg" },
      { src: "assets/Vps-Partner3 .svg" },
    ];
    this.cells = Array.from(this.grid.querySelectorAll(".partner-cell"));

    this._initLogos();
    this._bindReveal();
  }

  _initLogos() {
    if (this.reduceMotion) return;
    const shuffled = this._shuffle(this.logoAssets);
    this.cellStates = this.cells.map((cell, index) => {
      const currentImage = cell.querySelector(".partner-cell__logo--current");
      const currentLogo = shuffled[index];
      currentImage.src = currentLogo.src;
      return { cell, currentImage, nextImage: cell.querySelector(".partner-cell__logo--next"), currentLogo };
    });
    this.availableLogos = shuffled.slice(this.cells.length);

    this.grid.classList.add("is-rotating");
    window.gsap.delayedCall(1.8, () => this._rotateGrid());
  }

  _shuffle(logos) {
    const shuffledLogos = [...logos];
    for (let index = shuffledLogos.length - 1; index > 0; index -= 1) {
      const swapIndex = Math.floor(Math.random() * (index + 1));
      [shuffledLogos[index], shuffledLogos[swapIndex]] = [shuffledLogos[swapIndex], shuffledLogos[index]];
    }
    return shuffledLogos;
  }

  _rotateCell(cellState, onComplete) {
    const nextLogo = this.availableLogos.shift();
    const outgoingLogo = cellState.currentLogo;
    const travelDistance = cellState.cell.clientHeight;
    cellState.nextImage.src = nextLogo.src;

    window.gsap.set(cellState.nextImage, { y: travelDistance, autoAlpha: 0 });
    window.gsap.timeline({
      onComplete: () => {
        const outgoingImage = cellState.currentImage;
        const incomingImage = cellState.nextImage;
        outgoingImage.classList.replace("partner-cell__logo--current", "partner-cell__logo--next");
        incomingImage.classList.replace("partner-cell__logo--next", "partner-cell__logo--current");
        cellState.currentImage = incomingImage;
        cellState.nextImage = outgoingImage;
        cellState.currentLogo = nextLogo;
        window.gsap.set(cellState.currentImage, { clearProps: "transform,opacity,visibility" });
        window.gsap.set(cellState.nextImage, { clearProps: "transform,opacity,visibility" });
        this.availableLogos.push(outgoingLogo);
        onComplete();
      },
    })
      .to(cellState.currentImage, {
        y: -travelDistance,
        autoAlpha: 0,
        duration: .75,
        ease: "power2.inOut",
      }, 0)
      .to(cellState.nextImage, {
        y: 0,
        autoAlpha: 1,
        duration: .75,
        ease: "power2.inOut",
      }, 0);
  }

  _rotateGrid() {
    let nextCellIndex = 0;
    let completedCells = 0;

    const scheduleNextCell = () => {
      if (nextCellIndex === this.cellStates.length) return;
      if (this.availableLogos.length === 0) {
        window.gsap.delayedCall(.06, scheduleNextCell);
        return;
      }
      const cellState = this.cellStates[nextCellIndex];
      nextCellIndex += 1;
      this._rotateCell(cellState, () => {
        completedCells += 1;
        if (completedCells === this.cellStates.length) {
          window.gsap.delayedCall(2.4, () => this._rotateGrid());
        }
      });
      window.gsap.delayedCall(.12, scheduleNextCell);
    };

    scheduleNextCell();
  }

  _bindReveal() {
    if (this.reduceMotion) return;
    window.gsap.set([this.title, this.description, this.grid], { autoAlpha: 0, y: 22 });
    window.ScrollTrigger.create({
      trigger: this.section,
      start: "top 75%",
      onEnter: this._reveal.bind(this),
      onEnterBack: this._reveal.bind(this),
    });
  }

  _reveal() {
    if (this._revealed) return;
    this._revealed = true;
    window.gsap.timeline({ defaults: { ease: "power3.out" } })
      .to(this.title, { autoAlpha: 1, y: 0, duration: .56 }, 0)
      .to(this.description, { autoAlpha: 1, y: 0, duration: .56 }, .13)
      .to(this.grid, { autoAlpha: 1, y: 0, duration: .62 }, .27);
  }
}
