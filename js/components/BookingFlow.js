import { Component } from "../core/Component.js";
import { SelfBookingStep } from "./SelfBookingStep.js";
import { GroupBookingStep } from "./GroupBookingStep.js";

export class BookingFlow extends Component {
  constructor(root) {
    super(root);
    this.currentBookingStep = 1;
    this.activeBookingType = "self";
    this.bookingReturnFocus = null;
    this.discardConfirmationReturnFocus = null;
    this.unconfirmMember = null;
    this.bookingDataLoadError = false;
    this.selfBookingStep = null;
    this.groupBookingStep = null;
  }

  mount() {
    this.modal = this.root;
    this.dialog = this.root.querySelector(".booking-modal__dialog");
    this.typeLabel = this.root.querySelector("#bookingTypeLabel");
    this.opportunity = this.root.querySelector("#bookingOpportunity");
    this.stepper = this.root.querySelector("#bookingStepper");
    this.stepperItems = Array.from(this.root.querySelectorAll(".booking-stepper [data-step]"));
    this.groupStepOne = this.root.querySelector("#bookingGroupStepOne");
    this.groupStepTwo = this.root.querySelector("#bookingGroupStepTwo");
    this.groupStepThree = this.root.querySelector("#bookingGroupStepThree");
    this.stepOne = this.root.querySelector("#bookingStepOne");
    this.stepTwo = this.root.querySelector("#bookingStepTwo");
    this.stepFive = this.root.querySelector("#bookingStepFive");
    this.stepSix = this.root.querySelector("#bookingStepSix");
    this.stepSeven = this.root.querySelector("#bookingStepSeven");
    this.continueBooking = this.root.querySelector("#continueBooking");
    this.back = this.root.querySelector("#bookingBack");
    this.acknowledgment = this.root.querySelector("#bookingScheduleAcknowledgment");
    this.acknowledgmentConfirm = this.root.querySelector("#bookingScheduleAcknowledgmentConfirm");
    this.discardConfirmation = this.root.querySelector("#bookingDiscardConfirmation");
    this.keepRegistration = this.root.querySelector("#bookingKeepRegistration");
    this.confirmDiscard = this.root.querySelector("#bookingConfirmDiscard");
    this.unconfirmConfirmation = this.root.querySelector("#bookingUnconfirmConfirmation");
    this.keepMemberConfirmed = this.root.querySelector("#bookingKeepMemberConfirmed");
    this.returnMemberToPending = this.root.querySelector("#bookingReturnMemberToPending");
    this.unconfirmText = this.root.querySelector("#bookingUnconfirmText");
    this.closeButton = this.root.querySelector("#closeBookingModal");
    this.status = this.root.querySelector("#bookingStatus");

    if (!this.dialog || !this.continueBooking) return;

    this.selfBookingStep = new SelfBookingStep(this, this.root);
    this.groupBookingStep = new GroupBookingStep(this, this.root);

    this._bind();
    this.selfBookingStep.mount();
    this.groupBookingStep.mount();
  }

  _bind() {
    this._on(this.closeButton, "click", () => this.showDiscardConfirmation());
    this._on(this.modal, "click", (event) => {
      if (event.target === this.modal) this.showDiscardConfirmation();
    });
    this._on(this.keepRegistration, "click", () => this.hideDiscardConfirmation(false));
    this._on(this.confirmDiscard, "click", () => this.hideDiscardConfirmation(true));
    this._on(this.keepMemberConfirmed, "click", () => this.hideUnconfirmConfirmation(false));
    this._on(this.returnMemberToPending, "click", () => this.hideUnconfirmConfirmation(true));
    this._on(this.continueBooking, "click", () => this._onContinue());
    this._on(this.back, "click", () => this._onBack());
    this._on(this.acknowledgmentConfirm, "click", () => this._onAcknowledgeConfirm());
    this._on(document, "click", (event) => {
      const button = event.target.closest(".event-card__signup");
      if (!button) return;
      this.open(button.dataset.bookingType, button);
    });
    this._on(document.querySelector("#registrationToastClose"), "click", () => this._dismissToast());
    this._on(document, "keydown", (event) => this._onKeyDown(event));
  }

  _onContinue() {
    if (this.activeBookingType === "group") {
      if (this.currentBookingStep === 1) {
        if (!this.groupBookingStep.canProceedStepOne()) return;
        this.groupBookingStep.continueStepOne();
        return;
      }
      if (this.currentBookingStep === 2) {
        if (!this.groupBookingStep.canProceedStepTwo()) return;
        this.groupBookingStep.continueStepTwo();
        return;
      }
      if (this.currentBookingStep === 3) {
        this.showAcknowledgment();
        return;
      }
      return;
    }

    if (this.currentBookingStep === 1) {
      if (!this.selfBookingStep.canProceedStepOne()) return;
      this.selfBookingStep.continueStepOne();
      return;
    }
    if (this.currentBookingStep === 2) {
      if (!this.selfBookingStep.canProceedStepTwo()) return;
      this.selfBookingStep.continueStepTwo();
      return;
    }
    if (this.currentBookingStep === 3) {
      if (!this.selfBookingStep.canProceedStepThree()) return;
      this.selfBookingStep.continueStepThree();
      return;
    }
    if (this.currentBookingStep === 4) {
      if (!this.selfBookingStep.canProceedStepFour()) return;
      this.selfBookingStep.continueStepFour();
      return;
    }
    if (this.currentBookingStep === 5) {
      if (!this.selfBookingStep.canProceedStepFive()) return;
      this.selfBookingStep.continueStepFive();
      return;
    }
    if (this.currentBookingStep === 6) {
      if (!this.selfBookingStep.canProceedStepSix()) return;
      this.selfBookingStep.continueStepSix();
      return;
    }
    if (this.currentBookingStep === 7) {
      this.showAcknowledgment();
      return;
    }
  }

  _onBack() {
    if (this.activeBookingType === "group") {
      const next = this.currentBookingStep - 1;
      this.setBookingStep(next);
      const panel = [this.groupStepOne, this.groupStepTwo, this.groupStepThree][next - 1];
      panel?.querySelector("h3")?.focus();
      this.status.textContent = "";
      return;
    }

    if (this.currentBookingStep === 7) {
      this.setBookingStep(6);
      this.stepSix.querySelector("h3")?.focus();
      return;
    }
    if (this.currentBookingStep === 6) {
      this.setBookingStep(5);
      return;
    }
    if (this.currentBookingStep === 5) {
      this.setBookingStep(4);
      return;
    }
    if (this.currentBookingStep === 4) {
      this.selfBookingStep.restoreSecondaryTaskCategory();
      this.setBookingStep(3);
      return;
    }
    if (this.currentBookingStep === 3) {
      this.selfBookingStep.restorePrimaryTaskCategory();
      this.setBookingStep(2);
      return;
    }
    if (this.currentBookingStep === 2) {
      this.setBookingStep(1);
      this.selfBookingStep.restorePrimarySelection();
      return;
    }
    this.status.textContent = "";
  }

  _onAcknowledgeConfirm() {
    this.acknowledgment.hidden = true;
    this.acknowledgment.setAttribute("aria-hidden", "true");
    this.dialog.classList.remove("is-acknowledgment-open");
    this.status.textContent = this.activeBookingType === "group"
      ? "Your group registration has been confirmed for this session."
      : "Your application details have been confirmed for this session.";
    this.continueBooking.textContent = "Submitted";
    this.continueBooking.disabled = true;
    this.close();
    this.showToast(this.activeBookingType === "group"
      ? "Your group roster is confirmed and received."
      : "Your volunteer application is confirmed and received.");
  }

  _onKeyDown(event) {
    if (!this.modal.classList.contains("is-open")) return;

    if (!this.unconfirmConfirmation.hidden) {
      if (event.key === "Escape") {
        event.preventDefault();
        this.hideUnconfirmConfirmation(false);
      }
      if (event.key === "Tab") {
        event.preventDefault();
        if (event.shiftKey && document.activeElement === this.returnMemberToPending) this.keepMemberConfirmed.focus();
        else if (!event.shiftKey && document.activeElement === this.keepMemberConfirmed) this.returnMemberToPending.focus();
        else if (document.activeElement !== this.keepMemberConfirmed && document.activeElement !== this.returnMemberToPending) this.keepMemberConfirmed.focus();
      }
      return;
    }

    if (!this.discardConfirmation.hidden) {
      if (event.key === "Escape") {
        event.preventDefault();
        this.hideDiscardConfirmation(false);
      }
      if (event.key === "Tab") {
        event.preventDefault();
        if (event.shiftKey && document.activeElement === this.keepRegistration) this.confirmDiscard.focus();
        else if (!event.shiftKey && document.activeElement === this.confirmDiscard) this.keepRegistration.focus();
        else if (document.activeElement !== this.keepRegistration && document.activeElement !== this.confirmDiscard) this.keepRegistration.focus();
      }
      return;
    }

    if (!this.acknowledgment.hidden) {
      if (event.key === "Escape") event.preventDefault();
      if (event.key === "Tab") {
        event.preventDefault();
        this.acknowledgmentConfirm.focus();
      }
      return;
    }

    if (event.key === "Escape") {
      event.preventDefault();
      this.showDiscardConfirmation();
    }
    if (event.key === "Tab") {
      const focusable = Array.from(this.modal.querySelectorAll("button:not([disabled]), input:not([type=\"hidden\"]):not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex=\"-1\"])"))
        .filter((element) => element.tabIndex >= 0 && !element.closest("[hidden]"));
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  open(type, button) {
    const card = button.closest(".event-card");
    const bookingType = type === "group" ? "group" : "self";
    this.activeBookingType = bookingType;
    this.bookingReturnFocus = button;
    this.typeLabel.textContent = bookingType === "group" ? "Group sign-up" : "Self sign-up";
    this.opportunity.textContent = card.querySelector(".event-card__title")?.textContent.trim() || card.querySelector("h3")?.textContent.trim() || "Volunteer opportunity";
    this.reset();
    this.modal.classList.add("is-open");
    this.modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("has-event-modal");
    this.dialog.focus();
  }

  close() {
    this.modal.classList.remove("is-open");
    this.modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("has-event-modal");
    if (this.bookingReturnFocus) this.bookingReturnFocus.focus();
  }

  reset() {
    this.typeLabel.textContent = this.activeBookingType === "group" ? "Group sign-up" : "Self sign-up";
    this.status.textContent = "";
    if (this.activeBookingType === "self") this.selfBookingStep.resetSelf();
    else this.groupBookingStep.resetGroup();
    this.setBookingStep(1);
  }

  setBookingStep(step) {
    this.currentBookingStep = step;
    const isGroup = this.activeBookingType === "group";
    this.modal.classList.toggle("is-group-signup", isGroup);
    this.stepper.setAttribute("aria-label", isGroup ? "Group registration steps" : "Volunteer registration steps");

    this.groupStepOne.hidden = !isGroup || step !== 1;
    this.groupStepTwo.hidden = !isGroup || step !== 2;
    this.groupStepThree.hidden = !isGroup || step !== 3;
    this.stepOne.hidden = isGroup || (step !== 1 && step !== 3);
    this.stepTwo.hidden = isGroup || (step !== 2 && step !== 4);
    this.stepFive.hidden = isGroup || step !== 5;
    this.stepSix.hidden = isGroup || step !== 6;
    this.stepSeven.hidden = isGroup || step !== 7;

    const activePanel = isGroup
      ? [this.groupStepOne, this.groupStepTwo, this.groupStepThree][step - 1]
      : step === 1 || step === 3 ? this.stepOne
        : step === 2 || step === 4 ? this.stepTwo
          : step === 5 ? this.stepFive
            : step === 6 ? this.stepSix
              : this.stepSeven;

    if (this.modal.classList.contains("is-open")) {
      activePanel.classList.remove("is-entering");
      void activePanel.offsetWidth;
      activePanel.classList.add("is-entering");
    }

    this.back.hidden = step === 1;

    if (isGroup) {
      const groupStepNames = ["Upload Excel", "Review Members", "Review and Submit"];
      const selfStepNames = ["Primary Deployment Area and Venue", "Primary Task Category", "Secondary Deployment Area and Venue", "Secondary Task Category", "Shift/Schedule", "Volunteer Information", "Review and Submit"];
      this.stepperItems.forEach((item) => {
        const itemStep = Number(item.dataset.step);
        item.hidden = itemStep > 3;
        item.querySelector("small").textContent = groupStepNames[itemStep - 1] || selfStepNames[itemStep - 1];
        item.classList.toggle("is-current", itemStep === step);
        item.classList.toggle("is-complete", itemStep < step);
        if (itemStep === step) item.setAttribute("aria-current", "step");
        else item.removeAttribute("aria-current");
      });
      this.continueBooking.textContent = step === 1 || step === 2 ? "Next" : "Submit";
      if (step === 1) this.groupBookingStep.updateGroupStepOneValidity();
      else if (step === 2) this.groupBookingStep.updateGroupReviewValidity();
      else this.continueBooking.disabled = false;
      return;
    }

    this.stepperItems.forEach((item) => {
      item.hidden = false;
      item.querySelector("small").textContent = ["Primary Deployment Area and Venue", "Primary Task Category", "Secondary Deployment Area and Venue", "Secondary Task Category", "Shift/Schedule", "Volunteer Information", "Review and Submit"][Number(item.dataset.step) - 1];
    });
    this.modal.classList.remove("is-group-signup");
    this.continueBooking.textContent = step === 6 ? "Review and Submit" : step === 7 ? "Submit Application" : "Continue";
    if (step === 2 || step === 4) this.continueBooking.disabled = !this.selfBookingStep.selectedTaskCategory;
    if (step === 5) {
      this.continueBooking.disabled = this.selfBookingStep.shiftScheduleLoadError || !this.selfBookingStep.shiftScheduleData;
      this.selfBookingStep.shiftCalendar.setStep(5);
      this.selfBookingStep.shiftCalendar.initialize();
    }
    if (step !== 5) this.continueBooking.classList.remove("is-below-hour-target");
    if (step === 6) this.continueBooking.disabled = !this.selfBookingStep.updateVolunteerFormValidity();
    if (step === 7) this.continueBooking.disabled = false;
    if (step === 1 || step === 3) {
      const secondary = step === 3;
      this.root.querySelector("#bookingDeploymentHeading").textContent = secondary
        ? "Secondary Deployment Area and Venue"
        : "Primary Deployment Area and Venue";
      this.root.querySelector("#deploymentAreaLabel").textContent = secondary
        ? "Secondary Deployment Area"
        : "Primary Deployment Area";
    }
    this.stepperItems.forEach((item) => {
      const itemStep = Number(item.dataset.step);
      item.classList.toggle("is-current", itemStep === step);
      item.classList.toggle("is-complete", itemStep < step);
      if (itemStep === step) item.setAttribute("aria-current", "step");
      else item.removeAttribute("aria-current");
    });
  }

  showDiscardConfirmation() {
    if (!this.discardConfirmation.hidden || !this.acknowledgment.hidden) return;
    this.discardConfirmationReturnFocus = document.activeElement;
    this.discardConfirmation.hidden = false;
    this.discardConfirmation.setAttribute("aria-hidden", "false");
    this.dialog.classList.add("is-acknowledgment-open");
    this.keepRegistration.focus();
  }

  hideDiscardConfirmation(discard) {
    this.discardConfirmation.hidden = true;
    this.discardConfirmation.setAttribute("aria-hidden", "true");
    this.dialog.classList.remove("is-acknowledgment-open");
    if (discard) {
      this.close();
    } else if (this.discardConfirmationReturnFocus?.isConnected) {
      this.discardConfirmationReturnFocus.focus();
    }
    this.discardConfirmationReturnFocus = null;
  }

  showUnconfirmConfirmation(member) {
    this.unconfirmMember = member;
    this.unconfirmText.textContent = `Move ${member.firstName} ${member.lastName} back to pending confirmation? They will need to be confirmed again before you can continue.`;
    this.unconfirmConfirmation.hidden = false;
    this.unconfirmConfirmation.setAttribute("aria-hidden", "false");
    this.dialog.classList.add("is-acknowledgment-open");
    this.keepMemberConfirmed.focus();
  }

  hideUnconfirmConfirmation(returnToPending) {
    const member = this.unconfirmMember;
    this.unconfirmConfirmation.hidden = true;
    this.unconfirmConfirmation.setAttribute("aria-hidden", "true");
    this.dialog.classList.remove("is-acknowledgment-open");
    this.unconfirmMember = null;
    if (returnToPending && member) {
      member.confirmed = false;
      this.groupBookingStep.renderGroupReview();
    }
    if (member) {
      const button = Array.from(this.root.querySelectorAll("[data-member-id]"))
        .find((candidate) => candidate.dataset.memberId === member.id);
      button?.focus();
    }
  }

  showAcknowledgment() {
    this.acknowledgment.hidden = false;
    this.acknowledgment.setAttribute("aria-hidden", "false");
    this.dialog.classList.add("is-acknowledgment-open");
    this.acknowledgmentConfirm.focus();
  }

  _dismissToast() {
    const toast = document.querySelector("#registrationToast");
    if (!toast) return;
    window.clearTimeout(this._toastTimer);
    toast.classList.remove("is-visible");
    window.setTimeout(() => { toast.hidden = true; }, 220);
  }

  showToast(message) {
    const toast = document.querySelector("#registrationToast");
    const toastMessage = document.querySelector("#registrationToastMessage");
    if (!toast || !toastMessage) return;
    toastMessage.textContent = message;
    toast.hidden = false;
    requestAnimationFrame(() => toast.classList.add("is-visible"));
    window.clearTimeout(this._toastTimer);
    this._toastTimer = window.setTimeout(() => {
      toast.classList.remove("is-visible");
      window.setTimeout(() => { toast.hidden = true; }, 220);
    }, 9000);
  }
}
