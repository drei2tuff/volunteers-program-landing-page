import { Component } from "../core/Component.js";

export class ShiftCalendar extends Component {
  constructor(root, selectedShifts) {
    super(root);
    this.selectedShifts = selectedShifts;
    this.shiftScheduleData = null;
    this.shiftScheduleLoadError = false;
    this.activeShiftDate = null;
    this.visibleShiftMonth = null;
    this.minimumShiftSelections = 7;
    this.maximumShiftSelections = 10;
    this.currentBookingStep = 5;
  }

  mount() {
    this.calendarDays = this.root.querySelector("#bookingCalendarDays");
    this.calendarMonth = this.root.querySelector("#bookingCalendarMonth");
    this.calendarPrevious = this.root.querySelector("#bookingCalendarPrevious");
    this.calendarNext = this.root.querySelector("#bookingCalendarNext");
    this.shiftList = this.root.querySelector("#bookingShiftList");
    this.shiftDateHeading = this.root.querySelector("#bookingShiftDateHeading");
    this.bookingStatus = this.root.querySelector("#bookingStatus");
    this.continueBooking = this.root.querySelector("#continueBooking");
    this.progressBar = this.root.querySelector(".booking-shift-progress");
    this.progressFill = this.root.querySelector("#bookingShiftProgress");
    this.progressPercent = this.root.querySelector("#bookingShiftPercentage");
    this.selectedShiftCountEl = this.root.querySelector("#selectedShiftCount");
    this.selectedVolunteerHoursEl = this.root.querySelector("#selectedVolunteerHours");
    this.requiredVolunteerHoursEl = this.root.querySelector("#requiredVolunteerHours");
    this.remainingVolunteerHoursEl = this.root.querySelector("#remainingVolunteerHours");

    if (!this.calendarDays || !this.shiftList) return;

    this._bind();
    this._initialize();
  }

  _bind() {
    this._on(this.calendarPrevious, "click", () => this._changeShiftMonth(-1));
    this._on(this.calendarNext, "click", () => this._changeShiftMonth(1));
  }

  load() {
    return fetch("data/booking-shifts.json")
      .then((response) => {
        if (!response.ok) throw new Error("Could not load shift availability.");
        return response.json();
      })
      .then((schedule) => {
        this.shiftScheduleData = schedule;
        this.shiftScheduleLoadError = false;
        this._initialize();
      })
      .catch(() => {
        this.shiftScheduleLoadError = true;
        this._renderShiftOptions();
      });
  }

  setSchedule(schedule) {
    this.shiftScheduleData = schedule;
    this.shiftScheduleLoadError = false;
    if (this.calendarDays) this._initialize();
  }

  setLoadError() {
    this.shiftScheduleLoadError = true;
    if (this.calendarDays) this._renderShiftOptions();
  }

  setStep(step) {
    this.currentBookingStep = step;
    this._updateShiftSummary();
  }

  initialize() {
    this._initialize();
  }

  _initialize() {
    if (this.shiftScheduleLoadError || !this.shiftScheduleData) {
      this._renderShiftOptions();
      return;
    }
    if (!this.visibleShiftMonth) {
      const [year, month] = this.shiftScheduleData.eventStart.split("-").map(Number);
      this.visibleShiftMonth = [year, month];
    }
    if (!this.activeShiftDate) this.activeShiftDate = this.shiftScheduleData.eventStart;
    this._renderShiftCalendar();
    this._renderShiftOptions();
    this._updateShiftSummary();
  }

  _formatShiftDate(date) {
    return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  }

  _getSelectedShiftCount(date) {
    return Array.from(this.selectedShifts).filter((selection) => !date || selection.startsWith(`${date}|`)).length;
  }

  _updateShiftSummary() {
    const selectedCount = this.selectedShifts.size;
    const hours = selectedCount * (this.shiftScheduleData?.hoursPerShift || 6);
    const requiredHours = this.shiftScheduleData?.requiredHours || 42;
    const remainingHours = Math.max(requiredHours - hours, 0);
    this.selectedShiftCountEl.textContent = String(selectedCount);
    this.selectedVolunteerHoursEl.textContent = String(hours);
    this.requiredVolunteerHoursEl.textContent = String(requiredHours);
    this.remainingVolunteerHoursEl.textContent = String(remainingHours);
    const percentage = Math.min(100, Math.round((hours / requiredHours) * 100));
    this.progressBar.setAttribute("aria-valuemax", String(requiredHours));
    this.progressBar.setAttribute("aria-valuenow", String(Math.min(hours, requiredHours)));
    this.progressBar.classList.toggle("is-complete", percentage === 100);
    this.progressBar.setAttribute("aria-valuetext", `${percentage}% complete`);
    this.progressFill.style.width = `${percentage}%`;
    this.progressPercent.textContent = `${percentage}%`;
    if (this.currentBookingStep === 5) {
      this.continueBooking.classList.toggle("is-below-hour-target", percentage < 100);
    }
  }

  _renderShiftCalendar() {
    if (!this.shiftScheduleData) return;
    this.calendarDays.replaceChildren();
    const [year, month] = this.visibleShiftMonth || this.shiftScheduleData.eventStart.split("-").map(Number);
    this.calendarMonth.textContent = new Date(year, month - 1, 1, 12).toLocaleDateString("en-US", { month: "long", year: "numeric" });
    const firstDay = new Date(year, month - 1, 1, 12).getDay();
    const daysInMonth = new Date(year, month, 0, 12).getDate();
    const eventStart = this.shiftScheduleData.eventStart;
    const eventEnd = this.shiftScheduleData.eventEnd;

    for (let cellIndex = 0; cellIndex < 42; cellIndex += 1) {
      const day = cellIndex - firstDay + 1;
      if (day < 1 || day > daysInMonth) {
        const blank = document.createElement("span");
        blank.setAttribute("aria-hidden", "true");
        this.calendarDays.append(blank);
        continue;
      }

      const date = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const dateButton = document.createElement("button");
      dateButton.type = "button";
      dateButton.className = "booking-calendar-day";
      dateButton.textContent = String(day);
      dateButton.setAttribute("aria-label", this._formatShiftDate(date));
      dateButton.setAttribute("aria-pressed", String(date === this.activeShiftDate));
      const isEventDate = date >= eventStart && date <= eventEnd;
      dateButton.classList.add(isEventDate ? "is-event-date" : "is-outside-event");
      if (date === this.activeShiftDate) dateButton.classList.add("is-current");
      if (this._getSelectedShiftCount(date) > 0) dateButton.classList.add("has-selected-shifts");
      dateButton.addEventListener("click", () => {
        this.activeShiftDate = date;
        this._renderShiftCalendar();
        this._renderShiftOptions();
      });
      this.calendarDays.append(dateButton);
    }
  }

  _renderShiftOptions() {
    this.shiftList.replaceChildren();
    if (this.shiftScheduleLoadError || !this.shiftScheduleData) {
      const message = document.createElement("p");
      message.className = "booking-task-empty";
      message.textContent = this.shiftScheduleLoadError
        ? "Shift availability could not be loaded. Please refresh the page and try again."
        : "Loading shift availability…";
      this.shiftList.append(message);
      return;
    }

    this.shiftDateHeading.textContent = `Shifts for ${new Date(`${this.activeShiftDate}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric" })}`;
    if (this.activeShiftDate < this.shiftScheduleData.eventStart || this.activeShiftDate > this.shiftScheduleData.eventEnd) {
      const message = document.createElement("p");
      message.className = "booking-task-empty";
      message.textContent = "No Shifts Available";
      this.shiftList.append(message);
      return;
    }
    const selectedPerDay = this._getSelectedShiftCount(this.activeShiftDate);
    const capacities = this.shiftScheduleData.dates[this.activeShiftDate] || {};

    this.shiftScheduleData.shifts.forEach((shift) => {
      const key = `${this.activeShiftDate}|${shift.id}`;
      const selected = this.selectedShifts.has(key);
      const capacity = Number(capacities[shift.id] || 0);
      const isFull = capacity === 0;
      const atDailyLimit = !selected && selectedPerDay >= this.shiftScheduleData.maxShiftsPerDay;
      const atBookingLimit = !selected && this.selectedShifts.size >= this.maximumShiftSelections;
      const option = document.createElement("button");
      option.type = "button";
      option.className = "booking-shift-option";
      option.setAttribute("aria-pressed", String(selected));
      option.disabled = isFull || atDailyLimit || atBookingLimit;
      if (selected) option.classList.add("is-selected");
      if (isFull) option.classList.add("is-full");

      const name = document.createElement("strong");
      name.textContent = shift.name;
      const time = document.createElement("span");
      time.className = "booking-shift-option__time";
      time.textContent = `${shift.startTime} – ${shift.endTime} · ${this.shiftScheduleData.hoursPerShift} hours`;
      option.append(name, time);
      option.addEventListener("click", () => {
        if (this.selectedShifts.has(key)) this.selectedShifts.delete(key);
        else if (this.selectedShifts.size < this.maximumShiftSelections) this.selectedShifts.add(key);
        else {
          this.bookingStatus.textContent = `You can select a maximum of ${this.maximumShiftSelections} shifts.`;
          return;
        }
        this._updateShiftSummary();
        this._renderShiftCalendar();
        this._renderShiftOptions();
        this.bookingStatus.textContent = "";
      });
      this.shiftList.append(option);
    });
  }

  _changeShiftMonth(offset) {
    if (!this.visibleShiftMonth) return;
    const nextMonth = new Date(this.visibleShiftMonth[0], this.visibleShiftMonth[1] - 1 + offset, 1, 12);
    const year = nextMonth.getFullYear();
    const month = nextMonth.getMonth() + 1;
    this.visibleShiftMonth = [year, month];
    this.activeShiftDate = `${year}-${String(month).padStart(2, "0")}-01`;
    this._renderShiftCalendar();
    this._renderShiftOptions();
  }
}
