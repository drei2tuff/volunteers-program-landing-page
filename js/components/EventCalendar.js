import { Component } from "../core/Component.js";

export class EventCalendar extends Component {
  constructor(root) {
    super(root);
    this.calendarElement = root;
    this.eventModal = document.querySelector("#eventModal");
    this.lastFocusedElement = null;
  }

  mount() {
    if (!window.FullCalendar) {
      this.calendarElement.textContent = "The activities calendar could not be loaded. Please try again later.";
      this.calendarElement.setAttribute("role", "status");
      return;
    }

    this.calendarFilters = Array.from(document.querySelectorAll(".calendar-filter"));
    this.calendarWrapper = document.querySelector(".calendar-wrapper");
    this.modalDialog = this.eventModal.querySelector(".event-modal__dialog");
    this.modalFields = {
      title: document.querySelector("#modalTitle"),
      date: document.querySelector("#modalDate"),
      time: document.querySelector("#modalTime"),
      location: document.querySelector("#modalLocation"),
      description: document.querySelector("#modalDescription"),
      program: document.querySelector("#modalProgram"),
    };

    this.volunteerEvents = [
      {
        title: "QC EcoSulong",
        start: "2026-12-05T08:00:00",
        end: "2026-12-05T12:00:00",
        allDay: false,
        extendedProps: {
          category: "ecosulong",
          program: "QC EcoSulong",
          time: "8:00 AM - 12:00 PM",
          location: "Quezon City",
          description: "Sample completed activity added to preview the Past Activities filter. Replace with approved event details before launch.",
        },
      },
      {
        title: "QC EcoSulong",
        start: "2026-12-12T09:00:00",
        end: "2026-12-12T11:00:00",
        allDay: false,
        extendedProps: {
          category: "ecosulong",
          program: "QC EcoSulong",
          time: "9:00 AM - 11:00 AM",
          location: "Quezon City Hall",
          description: "Orientation session for newly registered volunteers. Learn about the mission, responsibilities, and upcoming volunteer opportunities.",
        },
      },
      {
        title: "QC EcoSulong",
        start: "2026-12-15T08:00:00",
        end: "2026-12-15T12:00:00",
        allDay: false,
        extendedProps: {
          category: "ecosulong",
          program: "QC EcoSulong",
          time: "8:00 AM - 12:00 PM",
          location: "Barangay Commonwealth",
          description: "Join fellow volunteers in cleaning public spaces and promoting environmental awareness within the community.",
        },
      },
      {
        title: "QC EdukAksyon",
        start: "2026-12-18T13:00:00",
        end: "2026-12-18T17:00:00",
        allDay: false,
        extendedProps: {
          category: "edukaksyon",
          program: "QC EdukAksyon",
          time: "1:00 PM - 5:00 PM",
          location: "QC Training Center",
          description: "Basic first aid and emergency response training designed for active BAYANIHANG QC volunteers.",
        },
      },
      {
        title: "KyuSpecial Events",
        start: "2026-12-22T08:00:00",
        end: "2026-12-22T16:00:00",
        allDay: false,
        extendedProps: {
          category: "kyuspecial",
          program: "KyuSpecial Events",
          time: "8:00 AM - 4:00 PM",
          location: "District 2 Operations Center",
          description: "Distribution of relief goods and assistance to affected communities.",
        },
      },
    ];

    const programColors = {
      ecosulong: "#bbf7d0",
      edukaksyon: "#bfdbfe",
      siglaro: "#fecaca",
      kyuspecial: "#fed7aa",
      palarong: "#fecaca",
    };

    this.volunteerEvents.forEach((event) => {
      event.color = programColors[event.extendedProps.category] || "#64748b";
      event.textColor = "#17324b";
    });

    this._bind();
    this._initCalendar();
  }

  _isPastActivity(event) {
    const end = event.end ? new Date(event.end) : new Date(event.start);
    if (event.allDay) {
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      return end <= today;
    }
    return end < new Date();
  }

  _bind() {
    this._on(document.querySelector("#closeModal"), "click", () => this.closeEventModal());
    this._on(document.querySelector("#closeModalBtn"), "click", () => this.closeEventModal());
    this._on(this.eventModal, "click", (event) => {
      if (event.target === this.eventModal) this.closeEventModal();
    });
    this._on(document, "keydown", (event) => {
      if (!this.eventModal.classList.contains("is-open")) return;
      if (event.key === "Escape") this.closeEventModal();
      if (event.key === "Tab") {
        const focusable = Array.from(this.eventModal.querySelectorAll("a[href], button:not([disabled])"));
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
    });

    this.calendarFilters.forEach((button) => {
      this._on(button, "click", () => {
        const category = button.dataset.category;
        this.calendarFilters.forEach((filter) => {
          const active = filter === button;
          filter.classList.toggle("is-active", active);
          filter.setAttribute("aria-pressed", String(active));
        });
        this.calendar.removeAllEvents();
        this.volunteerEvents
          .filter((event) => {
            if (category === "all") return true;
            if (category !== "past") return event.extendedProps.category === category;
            return this._isPastActivity(event);
          })
          .forEach((event) => this.calendar.addEvent(event));
      });
    });
  }

  _initCalendar() {
    this.calendar = new window.FullCalendar.Calendar(this.calendarElement, {
      initialView: "dayGridMonth",
      height: 620,
      expandRows: true,
      eventDisplay: "block",
      views: {
        dayGridMonth: { displayEventTime: false },
        timeGridWeek: { displayEventTime: true, displayEventEnd: true },
        listWeek: { displayEventTime: true, displayEventEnd: true },
      },
      eventClassNames: (info) => this._isPastActivity(info.event) ? ["is-past-activity"] : [],
      headerToolbar: {
        left: "prev,next",
        center: "title",
        right: "dayGridMonth,timeGridWeek,listWeek",
      },
      buttonText: { month: "Month", week: "Week", list: "List" },
      events: this.volunteerEvents,
      datesSet: (info) => {
        this.calendarWrapper.classList.toggle("is-list-view", info.view.type.startsWith("list"));
      },
      eventClick: (info) => this.openEventModal(info.event),
    });
    this.calendar.render();
  }

  closeEventModal() {
    this.eventModal.classList.remove("is-open");
    this.eventModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("has-event-modal");
    if (this.lastFocusedElement) this.lastFocusedElement.focus();
  }

  openEventModal(event) {
    this.lastFocusedElement = document.activeElement;
    this.modalFields.title.textContent = event.title;
    this.modalFields.program.textContent = event.extendedProps.program || event.title;
    this.modalFields.date.textContent = event.start.toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
    this.modalFields.time.textContent = event.extendedProps.time || "To be announced";
    this.modalFields.location.textContent = event.extendedProps.location || "Location not specified";
    this.modalFields.description.textContent = event.extendedProps.description || "More details will be announced soon.";
    document.querySelector("#registerEvent").href = "#contact";
    this.eventModal.classList.add("is-open");
    this.eventModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("has-event-modal");
    this.modalDialog.focus();
  }
}
