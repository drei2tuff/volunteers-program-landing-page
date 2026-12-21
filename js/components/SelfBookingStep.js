import { Component } from "../core/Component.js";
import { ShiftCalendar } from "./ShiftCalendar.js";

export class SelfBookingStep extends Component {
  constructor(flow, root) {
    super(root);
    this.flow = flow;
    this.bookingAreas = [];
    this.shiftScheduleData = null;
    this.shiftScheduleLoadError = false;
    this.bookingDataLoadError = false;
    this.primaryDeploymentAreaId = "";
    this.primaryDeploymentVenueName = "";
    this.primaryTaskCategory = null;
    this.secondaryDeploymentAreaId = "";
    this.secondaryDeploymentVenueName = "";
    this.secondaryTaskCategory = null;
    this.selectedTaskCategory = null;
    this.selectedShifts = new Set();
    this.minimumShiftSelections = 7;
    this.maximumShiftSelections = 10;
    this.shiftCalendar = null;
    this.taskCategoryIcons = {
      megaphone: "M3 11 21 6v12L3 14v-3Zm4 4 2 6h4l-3-5.5M21 10v4",
      trophy: "M8 3h8v5a4 4 0 0 1-8 0V3Zm4 9v5m-4 4h8m-6-4-2 4m6-4 2 4M8 5H4v2a4 4 0 0 0 4 4m8-6h4v2a4 4 0 0 1-4 4",
      broom: "m4 20 8-8m-3-3 7-7 4 4-7 7m-7-7 10 10M3 21h8",
      hospitality: "M6 3v7m-3-7v4a3 3 0 0 0 6 0V3m-3 7v11m9-18v18m0-18c3 2 3 6 0 8",
      headset: "M3 13v-2a9 9 0 0 1 18 0v2m-18 0v5h4v-7H3m18 2v5h-4v-7h4m-4 5a5 5 0 0 1-5 4h-1",
      logistics: "m3 7 9-4 9 4-9 4-9-4Zm0 0v10l9 4 9-4V7m-9 4v10m-5-12 9-4",
      safety: "M12 3 20 6v5c0 5-3.5 8.3-8 10-4.5-1.7-8-5-8-10V6l8-3Zm-3 9 2 2 4-4",
      store: "M3 10h18l-2-6H5l-2 6Zm2 0v10h14V10M9 20v-6h6v6m-12-10a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0",
      supply: "M3 7 8 4l5 3-5 3-5-3Zm8 0 5-3 5 3-5 3-5-3ZM3 7v6l5 3 5-3V7m0 0v6l5 3 3-2V7m-13 9v5l5 3 5-3v-5",
    };
  }

  mount() {
    this.modal = this.root;
    this.dialog = this.root.querySelector(".booking-modal__dialog");
    this.status = this.root.querySelector("#bookingStatus");
    this.continueBooking = this.root.querySelector("#continueBooking");
    this.bookingVolunteerForm = this.root.querySelector("#bookingVolunteerForm");
    this.bookingContactNumberInput = this.bookingVolunteerForm?.elements.contactNumber;
    this.bookingContactNumberError = this.root.querySelector("#bookingContactNumberError");
    this.bookingAgeInput = this.bookingVolunteerForm?.elements.age;
    this.bookingAgeError = this.root.querySelector("#bookingAgeError");
    this.bookingVolunteerFormStatus = this.root.querySelector("#bookingVolunteerFormStatus");
    this.bookingReviewSummary = this.root.querySelector("#bookingReviewSummary");
    this.bookingCategoryGrid = this.root.querySelector("#bookingCategoryGrid");
    this.bookingTaskSection = this.root.querySelector("#bookingTaskSection");
    this.bookingTaskHeading = this.root.querySelector("#bookingTaskHeading");
    this.bookingTaskList = this.root.querySelector("#bookingTaskList");
    this.deploymentArea = this.root.querySelector("#deploymentArea");
    this.deploymentAreaTrigger = this.root.querySelector("#deploymentAreaTrigger");
    this.deploymentAreaTriggerText = this.root.querySelector("#deploymentAreaTriggerText");
    this.deploymentAreaOptions = this.root.querySelector("#deploymentAreaOptions");
    this.deploymentVenue = this.root.querySelector("#deploymentVenue");
    this.deploymentVenueTrigger = this.root.querySelector("#deploymentVenueTrigger");
    this.deploymentVenueOptions = this.root.querySelector("#deploymentVenueOptions");
    this.bookingVenueField = this.root.querySelector("#bookingVenueField");

    this.shiftCalendar = new ShiftCalendar(this.root, this.selectedShifts);

    if (this.bookingVolunteerForm) {
      this._on(this.bookingVolunteerForm, "input", () => this.updateVolunteerFormValidity());
      this._on(this.bookingVolunteerForm, "change", () => this.updateVolunteerFormValidity());
    }

    if (this.deploymentAreaTrigger) {
      this._on(this.deploymentAreaTrigger, "click", () => this._setAreaListOpen(this.deploymentAreaOptions.hidden, this.deploymentAreaOptions.hidden));
      this._on(this.deploymentAreaTrigger, "keydown", (event) => {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          this._setAreaListOpen(true, true);
        }
      });
    }

    if (this.deploymentVenueTrigger) {
      this._on(this.deploymentVenueTrigger, "click", () => this._setVenueListOpen(this.deploymentVenueOptions.hidden, this.deploymentVenueOptions.hidden));
      this._on(this.deploymentVenueTrigger, "keydown", (event) => {
        if (event.key === "ArrowDown" || event.key === "ArrowUp") {
          event.preventDefault();
          this._setVenueListOpen(true, true);
          const options = this.deploymentVenueOptions.querySelectorAll('[role="option"]');
          if (options.length) options[event.key === "ArrowDown" ? 0 : options.length - 1].focus();
        }
      });
    }

    this._loadData();
    this.shiftCalendar.mount();
  }

  _loadData() {
    fetch("data/booking-venues.json")
      .then((response) => {
        if (!response.ok) throw new Error("Could not load booking venue data.");
        return response.json();
      })
      .then((data) => {
        this.bookingAreas = data.areas;
        this._addAreaPlaceholder();
        this.bookingAreas.forEach((area) => this._addAreaOption(area));
        this.deploymentAreaTrigger.disabled = false;
      })
      .catch(() => {
        this.bookingDataLoadError = true;
        this.deploymentAreaTriggerText.textContent = "Deployment areas unavailable";
        this.status.textContent = "We could not load the deployment areas. Please refresh the page and try again.";
      });

    fetch("data/booking-shifts.json")
      .then((response) => {
        if (!response.ok) throw new Error("Could not load shift availability.");
        return response.json();
      })
      .then((schedule) => {
        this.shiftScheduleData = schedule;
        this.shiftCalendar.setSchedule(schedule);
      })
      .catch(() => {
        this.shiftScheduleLoadError = true;
        this.shiftCalendar.setLoadError();
        if (this.flow.currentBookingStep === 5) {
          this.continueBooking.disabled = true;
          this.status.textContent = "We could not load shift availability. Please refresh the page and try again.";
        }
      });
  }

  updateVolunteerFormValidity() {
    if (!this.bookingVolunteerForm) return false;
    const namePattern = /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u;
    [
      [this.bookingVolunteerForm.elements.firstName, this.root.querySelector("#bookingFirstNameError")],
      [this.bookingVolunteerForm.elements.lastName, this.root.querySelector("#bookingLastNameError")],
      [this.bookingVolunteerForm.elements.emergencyContactName, this.root.querySelector("#bookingEmergencyNameError")],
    ].forEach(([input, error]) => {
      const value = input.value.trim();
      const invalidName = value.length > 0 && !namePattern.test(value);
      input.setCustomValidity(invalidName ? "Use letters only. Spaces, hyphens, apostrophes, and periods are allowed." : "");
      error.hidden = !invalidName;
    });

    const ageValue = this.bookingAgeInput.value.trim();
    const ageNumber = Number(ageValue);
    const invalidAge = ageValue.length > 0 && (!Number.isInteger(ageNumber) || ageNumber < 16 || ageNumber > 80);
    this.bookingAgeInput.setCustomValidity(invalidAge ? "Age must be between 16 and 80." : "");
    this.bookingAgeError.hidden = !invalidAge;

    const phonePattern = /^[0-9+()\s-]*$/;
    [
      [this.bookingContactNumberInput, this.bookingContactNumberError],
      [this.bookingVolunteerForm.elements.emergencyContactNumber, this.root.querySelector("#bookingEmergencyNumberError")],
    ].forEach(([input, error]) => {
      const value = input.value.trim();
      const digitCount = value.replace(/\D/g, "").length;
      const invalidPhone = value.length > 0 && (!phonePattern.test(value) || digitCount < 7 || digitCount > 15);
      input.setCustomValidity(invalidPhone ? "Enter a valid phone number using digits only, with an optional +, spaces, parentheses, or hyphens." : "");
      error.hidden = !invalidPhone;
    });

    const complete = this.bookingVolunteerForm.checkValidity();
    const currentStep = this.flow.currentBookingStep;
    if (currentStep === 6) {
      this.continueBooking.disabled = !complete;
      const missing = [];
      const invalid = [];
      Array.from(this.bookingVolunteerForm.elements).filter((control) => control.required).forEach((control) => {
        const label = control.closest("label")?.childNodes[0]?.textContent.trim() || control.name;
        if (!String(control.value).trim()) missing.push(label);
        else if (!control.validity.valid) invalid.push(label);
      });
      if (missing.length || invalid.length) {
        const reasons = [];
        if (missing.length) reasons.push(`Complete: ${missing.join(", ")}`);
        if (invalid.length) reasons.push(`Fix: ${invalid.join(", ")}`);
        this.bookingVolunteerFormStatus.textContent = `You can continue after the volunteer information is valid. ${reasons.join(". ")}.`;
      } else {
        this.bookingVolunteerFormStatus.textContent = "";
      }
    }
    return complete;
  }

  resetSelf() {
    this.bookingVolunteerForm.reset();
    this.updateVolunteerFormValidity();
    this.bookingReviewSummary.replaceChildren();
    this.deploymentArea.value = "";
    this.primaryDeploymentAreaId = "";
    this.primaryDeploymentVenueName = "";
    this.primaryTaskCategory = null;
    this.secondaryDeploymentAreaId = "";
    this.secondaryDeploymentVenueName = "";
    this.secondaryTaskCategory = null;
    this.selectedTaskCategory = null;
    this.selectedShifts.clear();
    this.shiftCalendar.activeShiftDate = null;
    this.shiftCalendar.visibleShiftMonth = null;
    this.shiftCalendar._updateShiftSummary();
    this.bookingCategoryGrid.replaceChildren();
    this.bookingTaskSection.hidden = true;
    this.bookingTaskList.replaceChildren();
    this.bookingVenueField.hidden = true;
    this.deploymentAreaTriggerText.textContent = this.bookingDataLoadError ? "Deployment areas unavailable" : "Choose a deployment area";
    this.deploymentAreaTrigger.disabled = this.bookingDataLoadError || this.bookingAreas.length === 0;
    this.deploymentAreaOptions.querySelectorAll('[role="option"]').forEach((option) => {
      option.removeAttribute("aria-disabled");
      option.classList.remove("is-disabled");
      option.setAttribute("aria-selected", option.dataset.placeholder === "true" ? "true" : "false");
    });
    this.deploymentAreaOptions.hidden = true;
    this.modal.classList.remove("has-open-deployment-list");
    this.deploymentAreaTrigger.setAttribute("aria-expanded", "false");
    this.deploymentVenue.value = "";
    this._setVenueTriggerLabel("Choose a venue");
    this.deploymentVenueTrigger.setAttribute("aria-expanded", "false");
    this.deploymentVenueOptions.replaceChildren();
    this.deploymentVenueOptions.hidden = true;
    this.modal.classList.remove("has-open-deployment-list");
    this.flow.status.textContent = this.bookingDataLoadError
      ? "We could not load the deployment areas. Please refresh the page and try again."
      : "";
  }

  _setAreaListOpen(open, focusList = false) {
    if (open) {
      this.deploymentVenueOptions.hidden = true;
      this.deploymentVenueTrigger.setAttribute("aria-expanded", "false");
    }
    this.deploymentAreaOptions.hidden = !open;
    this.deploymentAreaTrigger.setAttribute("aria-expanded", String(open));
    this.modal.classList.toggle("has-open-deployment-list", !this.deploymentAreaOptions.hidden || !this.deploymentVenueOptions.hidden);
    if (open && focusList) this.deploymentAreaOptions.querySelector('[role="option"]')?.focus();
  }

  _setVenueListOpen(open, focusList = false) {
    if (open) {
      this.deploymentAreaOptions.hidden = true;
      this.deploymentAreaTrigger.setAttribute("aria-expanded", "false");
    }
    this.deploymentVenueOptions.hidden = !open;
    this.deploymentVenueTrigger.setAttribute("aria-expanded", String(open));
    this.modal.classList.toggle("has-open-deployment-list", !this.deploymentAreaOptions.hidden || !this.deploymentVenueOptions.hidden);
    if (open && focusList) this.deploymentVenueOptions.querySelector('[role="option"]')?.focus();
  }

  _setVenueTriggerLabel(label) {
    this.deploymentVenueTrigger.replaceChildren(document.createTextNode(label));
    const chevron = document.createElement("span");
    chevron.setAttribute("aria-hidden", "true");
    chevron.textContent = "▾";
    this.deploymentVenueTrigger.append(chevron);
  }

  _addVenueOption(venue, selected = false) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = venue ? "booking-venue-option" : "booking-venue-option booking-option-placeholder";
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", String(selected));
    option.dataset.placeholder = String(!venue);
    option.tabIndex = -1;
    option.textContent = venue || "Choose a venue";
    option.addEventListener("click", () => {
      this.deploymentVenue.value = venue;
      this._setVenueTriggerLabel(venue || "Choose a venue");
      this.deploymentVenueOptions.querySelectorAll('[role="option"]').forEach((item) => {
        item.setAttribute("aria-selected", String(item === option));
      });
      this._setVenueListOpen(false);
      this.continueBooking.disabled = !this.deploymentArea.value || !this.deploymentVenue.value;
      this.selectedTaskCategory = null;
      this.bookingCategoryGrid.replaceChildren();
      this.bookingTaskSection.hidden = true;
      this.bookingTaskList.replaceChildren();
      this.status.textContent = "";
      this.deploymentVenueTrigger.focus();
    });
    option.addEventListener("keydown", (event) => this._handleVenueKeydown(event, option));
    this.deploymentVenueOptions.append(option);
  }

  _handleVenueKeydown(event, option) {
    const options = Array.from(this.deploymentVenueOptions.querySelectorAll('[role="option"]'));
    const index = options.indexOf(option);
    let nextIndex = null;
    if (event.key === "ArrowDown") nextIndex = Math.min(index + 1, options.length - 1);
    if (event.key === "ArrowUp") nextIndex = Math.max(index - 1, 0);
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = options.length - 1;
    if (event.key === "Escape") {
      this._setVenueListOpen(false);
      this.deploymentVenueTrigger.focus();
    }
    if (nextIndex !== null) {
      event.preventDefault();
      options[nextIndex].focus();
      options[nextIndex].scrollIntoView({ block: "nearest" });
    }
  }

  _addAreaPlaceholder() {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "booking-venue-option booking-option-placeholder";
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", "true");
    option.dataset.placeholder = "true";
    option.tabIndex = -1;
    option.textContent = "Choose a deployment area";
    option.addEventListener("click", () => {
      this.deploymentArea.value = "";
      this.deploymentAreaTriggerText.textContent = "Choose a deployment area";
      this.deploymentAreaOptions.querySelectorAll('[role="option"]').forEach((item) => {
        item.setAttribute("aria-selected", String(item === option));
      });
      this._setAreaListOpen(false);
      this.updateVenueOptions(null);
      this.deploymentAreaTrigger.focus();
    });
    option.addEventListener("keydown", (event) => this._handleAreaKeydown(event, option));
    this.deploymentAreaOptions.append(option);
  }

  _addAreaOption(area) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "booking-venue-option";
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", "false");
    option.tabIndex = -1;
    option.textContent = area.label;
    option.dataset.areaId = area.id;
    option.addEventListener("click", () => {
      if (option.getAttribute("aria-disabled") === "true") return;
      this.deploymentArea.value = area.id;
      this.deploymentAreaTriggerText.textContent = area.label;
      this.deploymentAreaOptions.querySelectorAll('[role="option"]').forEach((item) => {
        item.setAttribute("aria-selected", String(item === option));
      });
      this._setAreaListOpen(false);
      this.status.textContent = "";
      this.updateVenueOptions(area);
      this.deploymentAreaTrigger.focus();
    });
    option.addEventListener("keydown", (event) => this._handleAreaKeydown(event, option));
    this.deploymentAreaOptions.append(option);
  }

  _handleAreaKeydown(event, option) {
    const options = Array.from(this.deploymentAreaOptions.querySelectorAll('[role="option"]'));
    const index = options.indexOf(option);
    let nextIndex = null;
    if (event.key === "ArrowDown") nextIndex = Math.min(index + 1, options.length - 1);
    if (event.key === "ArrowUp") nextIndex = Math.max(index - 1, 0);
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = options.length - 1;
    if (event.key === "Escape") {
      this._setAreaListOpen(false);
      this.deploymentAreaTrigger.focus();
    }
    if (nextIndex !== null) {
      event.preventDefault();
      options[nextIndex].focus();
      options[nextIndex].scrollIntoView({ block: "nearest" });
    }
  }

  updateVenueOptions(selectedArea) {
    this.deploymentVenue.value = "";
    this.deploymentVenueOptions.replaceChildren();
    this.status.textContent = "";
    this._setVenueTriggerLabel("Choose a venue");
    this._setVenueListOpen(false);
    this.selectedTaskCategory = null;
    this.bookingCategoryGrid.replaceChildren();
    this.bookingTaskSection.hidden = true;
    this.bookingTaskList.replaceChildren();

    if (!selectedArea) {
      this.bookingVenueField.hidden = true;
      this.continueBooking.disabled = true;
      return;
    }

    this.bookingVenueField.hidden = false;
    if (selectedArea.venueMode === "select") {
      this._addVenueOption("", true);
      selectedArea.venues.forEach((venue) => this._addVenueOption(venue));
      this.continueBooking.disabled = true;
    } else {
      this._addVenueOption("", false);
      this._addVenueOption(selectedArea.venues[0], true);
      this.deploymentVenue.value = selectedArea.venues[0];
      this._setVenueTriggerLabel(selectedArea.venues[0]);
      this.continueBooking.disabled = false;
    }
  }

  _createTaskCategoryIcon(iconName) {
    const namespace = "http://www.w3.org/2000/svg";
    const icon = document.createElementNS(namespace, "svg");
    icon.setAttribute("viewBox", "0 0 24 24");
    icon.setAttribute("fill", "none");
    icon.setAttribute("stroke", "currentColor");
    icon.setAttribute("stroke-width", "1.8");
    icon.setAttribute("stroke-linecap", "round");
    icon.setAttribute("stroke-linejoin", "round");
    icon.setAttribute("aria-hidden", "true");
    const path = document.createElementNS(namespace, "path");
    path.setAttribute("d", this.taskCategoryIcons[iconName] || this.taskCategoryIcons.logistics);
    icon.append(path);
    return icon;
  }

  renderTaskList(category) {
    this.bookingTaskHeading.textContent = category.label;
    this.bookingTaskList.replaceChildren();
    this.bookingTaskSection.hidden = false;

    if (!category.tasks || category.tasks.length === 0) {
      const emptyState = document.createElement("p");
      emptyState.className = "booking-task-empty";
      emptyState.textContent = "Task details for this category are being prepared.";
      this.bookingTaskList.append(emptyState);
      return;
    }

    category.tasks.forEach((task) => {
      const taskCard = document.createElement("article");
      taskCard.className = "booking-task-card";
      const taskName = document.createElement("h4");
      taskName.textContent = task.name;
      taskCard.append(taskName);
      this.bookingTaskList.append(taskCard);
    });
  }

  renderTaskCategories(area) {
    this.bookingCategoryGrid.replaceChildren();
    this.bookingTaskSection.hidden = false;
    this.bookingTaskHeading.textContent = "Task Category";
    this.bookingTaskList.replaceChildren();
    const taskPrompt = document.createElement("p");
    taskPrompt.className = "booking-task-empty";
    taskPrompt.textContent = "Click a category to see its specific volunteer tasks.";
    this.bookingTaskList.append(taskPrompt);
    const categories = area.taskCategories || [];

    categories.forEach((category) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "booking-category-card";
      card.setAttribute("aria-pressed", String(this.selectedTaskCategory?.id === category.id));
      card.append(this._createTaskCategoryIcon(category.icon));
      const label = document.createElement("span");
      label.textContent = category.label;
      const indicator = document.createElement("span");
      indicator.className = "booking-category-card__indicator";
      indicator.setAttribute("aria-hidden", "true");
      indicator.textContent = "›";
      card.append(label, indicator);
      card.addEventListener("click", () => {
        this.selectedTaskCategory = category;
        this.renderTaskCategories(area);
        this.flow.continueBooking.disabled = false;
        this.status.textContent = "";
      });
      this.bookingCategoryGrid.append(card);
    });

    if (this.selectedTaskCategory) this.renderTaskList(this.selectedTaskCategory);
  }

  addReviewField(parent, label, value) {
    const field = document.createElement("div");
    field.className = "booking-review__field";
    const name = document.createElement("span");
    name.textContent = label;
    const content = document.createElement("strong");
    content.textContent = value || "—";
    field.append(name, content);
    parent.append(field);
  }

  addReviewCard(title, fields, className = "") {
    const card = document.createElement("section");
    card.className = `booking-review__card ${className}`.trim();
    const heading = document.createElement("h4");
    heading.textContent = title;
    const grid = document.createElement("div");
    grid.className = "booking-review__grid";
    fields.forEach(([label, value]) => this.addReviewField(grid, label, value));
    card.append(heading, grid);
    this.bookingReviewSummary.append(card);
    return card;
  }

  renderBookingReview() {
    this.bookingReviewSummary.replaceChildren();
    const primaryArea = this.bookingAreas.find((area) => area.id === this.primaryDeploymentAreaId);
    const secondaryArea = this.bookingAreas.find((area) => area.id === this.secondaryDeploymentAreaId);
    this.addReviewCard("Primary deployment", [
      ["Area", primaryArea?.label],
      ["Venue", this.primaryDeploymentVenueName],
      ["Task category", this.primaryTaskCategory?.label],
    ]);
    this.addReviewCard("Secondary deployment", [
      ["Area", secondaryArea?.label],
      ["Venue", this.secondaryDeploymentVenueName],
      ["Task category", this.secondaryTaskCategory?.label],
    ]);

    const shiftsCard = document.createElement("section");
    shiftsCard.className = "booking-review__card booking-review__card--wide";
    const shiftsHeading = document.createElement("h4");
    shiftsHeading.textContent = `Selected shifts (${this.selectedShifts.size})`;
    const shiftsList = document.createElement("ul");
    shiftsList.className = "booking-review__shift-list";
    Array.from(this.selectedShifts).sort((left, right) => {
      const [leftDate, leftShiftId] = left.split("|");
      const [rightDate, rightShiftId] = right.split("|");
      if (leftDate !== rightDate) return leftDate.localeCompare(rightDate);
      const shiftOrder = (id) => this.shiftScheduleData?.shifts.findIndex((shift) => shift.id === id) ?? 0;
      return shiftOrder(leftShiftId) - shiftOrder(rightShiftId);
    }).forEach((selection) => {
      const [date, shiftId] = selection.split("|");
      const shift = this.shiftScheduleData?.shifts.find((item) => item.id === shiftId);
      const listItem = document.createElement("li");
      listItem.textContent = `${this._formatShiftDate(date)} — ${shift?.name || shiftId}${shift ? ` (${shift.startTime}–${shift.endTime})` : ""}`;
      shiftsList.append(listItem);
    });
    shiftsCard.append(shiftsHeading, shiftsList);
    this.bookingReviewSummary.append(shiftsCard);

    const details = new FormData(this.bookingVolunteerForm);
    this.addReviewCard("Volunteer information", [
      ["First name", details.get("firstName")],
      ["Last name", details.get("lastName")],
      ["Nickname", details.get("nickname")],
      ["Age", details.get("age")],
      ["Contact number", details.get("contactNumber")],
      ["Email address", details.get("email")],
      ["Address", details.get("address")],
      ["Emergency contact", details.get("emergencyContactName")],
      ["Emergency contact number", details.get("emergencyContactNumber")],
      ["Emergency contact address", details.get("emergencyContactAddress")],
    ], "booking-review__card--wide");
  }

  _formatShiftDate(date) {
    return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  }

  canProceedStepOne() {
    const selectedArea = this.bookingAreas.find((area) => area.id === this.deploymentArea.value);
    return Boolean(selectedArea && this.deploymentVenue.value);
  }

  continueStepOne() {
    this.primaryDeploymentAreaId = this.deploymentArea.value;
    this.primaryDeploymentVenueName = this.deploymentVenue.value;
    this.selectedTaskCategory = null;
    const selectedArea = this.bookingAreas.find((area) => area.id === this.deploymentArea.value);
    this.renderTaskCategories(selectedArea);
    this.flow.continueBooking.disabled = true;
    this.flow.setBookingStep(2);
    this.status.textContent = "Choose a task category to continue.";
    this.bookingCategoryGrid.querySelector("button")?.focus();
  }

  canProceedStepTwo() {
    return Boolean(this.selectedTaskCategory);
  }

  continueStepTwo() {
    this.primaryTaskCategory = this.selectedTaskCategory;
    this.deploymentArea.value = "";
    this.deploymentAreaTriggerText.textContent = "Choose a deployment area";
    this.deploymentAreaOptions.querySelectorAll('[role="option"]').forEach((option) => {
      const isPrimary = option.dataset.areaId === this.primaryDeploymentAreaId;
      option.setAttribute("aria-disabled", String(isPrimary));
      option.classList.toggle("is-disabled", isPrimary);
      option.setAttribute("aria-selected", "false");
    });
    this.deploymentVenue.value = "";
    this._setVenueTriggerLabel("Choose a venue");
    this.deploymentVenueOptions.replaceChildren();
    this.bookingVenueField.hidden = true;
    this.flow.continueBooking.disabled = true;
    this.flow.setBookingStep(3);
    this.status.textContent = "Choose a secondary deployment area and venue. Your primary deployment area is unavailable.";
    this.deploymentAreaTrigger.focus();
  }

  canProceedStepThree() {
    return Boolean(this.deploymentArea.value && this.deploymentVenue.value);
  }

  continueStepThree() {
    if (this.secondaryDeploymentAreaId !== this.deploymentArea.value) this.secondaryTaskCategory = null;
    this.secondaryDeploymentAreaId = this.deploymentArea.value;
    this.secondaryDeploymentVenueName = this.deploymentVenue.value;
    this.selectedTaskCategory = this.secondaryTaskCategory;
    const selectedArea = this.bookingAreas.find((area) => area.id === this.deploymentArea.value);
    this.renderTaskCategories(selectedArea);
    this.flow.setBookingStep(4);
    this.flow.continueBooking.disabled = !this.selectedTaskCategory;
    this.status.textContent = "Choose a secondary task category to continue.";
    this.bookingCategoryGrid.querySelector("button")?.focus();
  }

  canProceedStepFour() {
    return Boolean(this.selectedTaskCategory);
  }

  continueStepFour() {
    this.secondaryTaskCategory = this.selectedTaskCategory;
    this.flow.setBookingStep(5);
    this.status.textContent = "Select preferred dates and shifts. You need at least 42 volunteer hours to continue.";
  }

  canProceedStepFive() {
    if (!this.shiftScheduleData || this.shiftScheduleLoadError) return false;
    const totalHours = this.selectedShifts.size * this.shiftScheduleData.hoursPerShift;
    return this.selectedShifts.size >= this.minimumShiftSelections
      && this.selectedShifts.size <= this.maximumShiftSelections
      && totalHours >= this.shiftScheduleData.requiredHours;
  }

  continueStepFive() {
    if (!this.canProceedStepFive()) {
      this.status.textContent = `Please select between ${this.minimumShiftSelections} and ${this.maximumShiftSelections} shifts (${this.minimumShiftSelections * this.shiftScheduleData.hoursPerShift}–${this.maximumShiftSelections * this.shiftScheduleData.hoursPerShift} hours) before proceeding.`;
      return;
    }
    this.status.textContent = "Your preferred shifts have been recorded for this booking session.";
    this.flow.setBookingStep(6);
    this.updateVolunteerFormValidity();
    this.root.querySelector("#bookingStepSix h3")?.focus();
  }

  canProceedStepSix() {
    return this.bookingVolunteerForm.reportValidity();
  }

  continueStepSix() {
    if (!this.canProceedStepSix()) return;
    this.renderBookingReview();
    this.flow.setBookingStep(7);
    this.status.textContent = "Review all your details before submitting your application.";
    this.root.querySelector("#bookingStepSeven h3")?.focus();
  }

  restorePrimarySelection() {
    this.flow.setBookingStep(1);
    this.deploymentAreaOptions.querySelectorAll('[role="option"]').forEach((option) => {
      option.removeAttribute("aria-disabled");
      option.classList.remove("is-disabled");
    });
    this.deploymentArea.value = this.primaryDeploymentAreaId;
    const primaryArea = this.bookingAreas.find((area) => area.id === this.primaryDeploymentAreaId);
    if (primaryArea) {
      this.deploymentAreaTriggerText.textContent = primaryArea.label;
      this.updateVenueOptions(primaryArea);
      this.deploymentVenue.value = this.primaryDeploymentVenueName;
      this._setVenueTriggerLabel(this.primaryDeploymentVenueName);
      this.flow.continueBooking.disabled = false;
    }
    this.status.textContent = "";
  }

  restorePrimaryTaskCategory() {
    this.selectedTaskCategory = this.primaryTaskCategory;
    this.flow.setBookingStep(2);
    const primaryArea = this.bookingAreas.find((area) => area.id === this.primaryDeploymentAreaId);
    if (primaryArea) {
      this.renderTaskCategories(primaryArea);
      this.flow.continueBooking.disabled = false;
    }
    this.status.textContent = "";
  }

  restoreSecondaryTaskCategory() {
    this.selectedTaskCategory = this.secondaryTaskCategory;
    this.flow.setBookingStep(3);
  }
}
