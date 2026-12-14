const menuToggle = document.querySelector(".menu-toggle");
const navigationMenu = document.querySelector(".navigation__menu");

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  navigationMenu.classList.toggle("is-open", !isExpanded);
});

navigationMenu.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    navigationMenu.classList.remove("is-open");
  }
});

const heroCarousel = document.querySelector(".hero-carousel");

if (heroCarousel) {
  const heroSlides = Array.from(heroCarousel.querySelectorAll(".hero-carousel__slide"));
  const heroDots = Array.from(heroCarousel.querySelectorAll(".hero-carousel__dot"));
  const heroStatus = heroCarousel.querySelector(".hero-carousel__status");
  const heroPrevious = heroCarousel.querySelector(".hero-carousel__arrow--previous");
  const heroNext = heroCarousel.querySelector(".hero-carousel__arrow--next");
  const heroBanner = heroCarousel.closest(".hero") || heroCarousel;
  const heroAutoplayDelay = 6000;
  let heroIndex = 0;
  let heroAutoplayTimer = null;
  let heroFocused = false;
  let heroHovered = false;

  function updateHeroSlide(nextIndex, announce = false) {
    heroIndex = (nextIndex + heroSlides.length) % heroSlides.length;

    heroSlides.forEach((slide, index) => {
      const active = index === heroIndex;
      slide.classList.toggle("is-active", active);
      slide.setAttribute("aria-hidden", String(!active));
      if (active) slide.removeAttribute("inert");
      else slide.setAttribute("inert", "");
    });

    heroDots.forEach((dot, index) => {
      const active = index === heroIndex;
      dot.classList.toggle("is-active", active);
      if (active) dot.setAttribute("aria-current", "true");
      else dot.removeAttribute("aria-current");
    });

    if (announce) heroStatus.textContent = `Slide ${heroIndex + 1} of ${heroSlides.length}`;
  }

  function stopHeroAutoplay() {
    window.clearTimeout(heroAutoplayTimer);
    heroAutoplayTimer = null;
  }

  function scheduleHeroAutoplay() {
    stopHeroAutoplay();
    if (heroFocused || heroHovered || document.hidden) return;

    heroAutoplayTimer = window.setTimeout(() => {
      updateHeroSlide(heroIndex + 1);
      scheduleHeroAutoplay();
    }, heroAutoplayDelay);
  }

  function navigateHero(nextIndex) {
    updateHeroSlide(nextIndex, true);
    scheduleHeroAutoplay();
  }

  heroPrevious.addEventListener("click", () => navigateHero(heroIndex - 1));
  heroNext.addEventListener("click", () => navigateHero(heroIndex + 1));
  heroDots.forEach((dot, index) => {
    dot.addEventListener("click", () => navigateHero(index));
  });

  heroCarousel.addEventListener("focusin", () => {
    heroFocused = true;
    stopHeroAutoplay();
  });
  heroCarousel.addEventListener("focusout", (event) => {
    if (!heroCarousel.contains(event.relatedTarget)) {
      heroFocused = false;
      scheduleHeroAutoplay();
    }
  });
  heroBanner.addEventListener("pointerenter", () => {
    heroHovered = true;
    stopHeroAutoplay();
  });
  heroBanner.addEventListener("pointerleave", () => {
    heroHovered = false;
    scheduleHeroAutoplay();
  });
  document.addEventListener("visibilitychange", scheduleHeroAutoplay);

  updateHeroSlide(heroIndex);
  scheduleHeroAutoplay();
}

const programTabs = document.querySelectorAll(".program-tab");
const eventCards = document.querySelectorAll(".event-card");

programTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const filter = tab.dataset.filter;

    programTabs.forEach((item) => {
      const active = item === tab;
      item.classList.toggle("is-active", active);
      item.setAttribute("aria-pressed", String(active));
    });

    eventCards.forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.program !== filter;
    });
  });
});

const bookingModal = document.querySelector("#bookingModal");

if (bookingModal) {
  const bookingDialog = bookingModal.querySelector(".booking-modal__dialog");
  const bookingTypeLabel = document.querySelector("#bookingTypeLabel");
  const bookingOpportunity = document.querySelector("#bookingOpportunity");
  const deploymentArea = document.querySelector("#deploymentArea");
  const deploymentAreaTrigger = document.querySelector("#deploymentAreaTrigger");
  const deploymentAreaTriggerText = document.querySelector("#deploymentAreaTriggerText");
  const deploymentAreaOptions = document.querySelector("#deploymentAreaOptions");
  const deploymentVenue = document.querySelector("#deploymentVenue");
  const deploymentVenueTrigger = document.querySelector("#deploymentVenueTrigger");
  const deploymentVenueOptions = document.querySelector("#deploymentVenueOptions");
  const bookingVenueField = document.querySelector("#bookingVenueField");
  const bookingStatus = document.querySelector("#bookingStatus");
  const continueBooking = document.querySelector("#continueBooking");
  const bookingBack = document.querySelector("#bookingBack");
  const bookingStepOne = document.querySelector("#bookingStepOne");
  const bookingStepTwo = document.querySelector("#bookingStepTwo");
  const bookingStepperItems = Array.from(document.querySelectorAll(".booking-stepper [data-step]"));
  const bookingCategoryGrid = document.querySelector("#bookingCategoryGrid");
  const bookingTaskSection = document.querySelector("#bookingTaskSection");
  const bookingTaskHeading = document.querySelector("#bookingTaskHeading");
  const bookingTaskList = document.querySelector("#bookingTaskList");
  const signupButtons = document.querySelectorAll(".event-card__signup");
  let bookingAreas = [];
  let bookingReturnFocus = null;
  let bookingDataLoadError = false;
  let currentBookingStep = 1;
  let selectedTaskCategory = null;

  const taskCategoryIcons = {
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

  function closeBookingFlow() {
    bookingModal.classList.remove("is-open");
    bookingModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("has-event-modal");
    if (bookingReturnFocus) bookingReturnFocus.focus();
  }

  function resetBookingStep() {
    deploymentArea.value = "";
    deploymentAreaTriggerText.textContent = bookingDataLoadError ? "Deployment areas unavailable" : "Choose a deployment area";
    deploymentAreaTrigger.disabled = bookingDataLoadError || bookingAreas.length === 0;
    deploymentAreaOptions.querySelectorAll('[role="option"]').forEach((option) => {
      option.setAttribute("aria-selected", option.dataset.placeholder === "true" ? "true" : "false");
    });
    deploymentAreaOptions.hidden = true;
    deploymentAreaTrigger.setAttribute("aria-expanded", "false");
    deploymentVenue.value = "";
    setVenueTriggerLabel("Choose a venue");
    deploymentVenueTrigger.setAttribute("aria-expanded", "false");
    deploymentVenueOptions.replaceChildren();
    deploymentVenueOptions.hidden = true;
    bookingVenueField.hidden = true;
    continueBooking.disabled = true;
    selectedTaskCategory = null;
    bookingCategoryGrid.replaceChildren();
    bookingTaskSection.hidden = true;
    bookingTaskList.replaceChildren();
    setBookingStep(1);
    bookingStatus.textContent = bookingDataLoadError
      ? "We could not load the deployment areas. Please refresh the page and try again."
      : "";
  }

  function setBookingStep(step) {
    currentBookingStep = step;
    bookingStepOne.hidden = step !== 1;
    bookingStepTwo.hidden = step !== 2;
    bookingBack.hidden = step === 1;
    bookingStepperItems.forEach((item) => {
      const itemStep = Number(item.dataset.step);
      item.classList.toggle("is-current", itemStep === step);
      item.classList.toggle("is-complete", itemStep < step);
      if (itemStep === step) item.setAttribute("aria-current", "step");
      else item.removeAttribute("aria-current");
    });
  }

  function createTaskCategoryIcon(iconName) {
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
    path.setAttribute("d", taskCategoryIcons[iconName] || taskCategoryIcons.logistics);
    icon.append(path);
    return icon;
  }

  function renderTaskList(category) {
    bookingTaskHeading.textContent = category.label;
    bookingTaskList.replaceChildren();
    bookingTaskSection.hidden = false;

    if (!category.tasks || category.tasks.length === 0) {
      const emptyState = document.createElement("p");
      emptyState.className = "booking-task-empty";
      emptyState.textContent = "Task details for this category are being prepared.";
      bookingTaskList.append(emptyState);
      return;
    }

    const largestSlotCount = Math.max(...category.tasks.map((task) => task.slots));
    category.tasks.forEach((task) => {
      const taskCard = document.createElement("article");
      taskCard.className = "booking-task-card";
      const taskName = document.createElement("h4");
      taskName.textContent = task.name;
      const slotLabel = document.createElement("p");
      slotLabel.className = "booking-task-card__slots";
      slotLabel.textContent = `${task.slots} volunteer slots available`;
      const progress = document.createElement("div");
      progress.className = "booking-task-card__progress";
      progress.setAttribute("role", "progressbar");
      progress.setAttribute("aria-label", `${task.name}: relative number of available slots`);
      progress.setAttribute("aria-valuemin", "0");
      progress.setAttribute("aria-valuemax", String(largestSlotCount));
      progress.setAttribute("aria-valuenow", String(task.slots));
      const fill = document.createElement("span");
      fill.style.width = `${Math.max(8, (task.slots / largestSlotCount) * 100)}%`;
      progress.append(fill);
      taskCard.append(taskName, slotLabel, progress);
      bookingTaskList.append(taskCard);
    });
  }

  function renderTaskCategories(area) {
    bookingCategoryGrid.replaceChildren();
    bookingTaskSection.hidden = false;
    bookingTaskHeading.textContent = "Choose a task category";
    bookingTaskList.replaceChildren();
    const taskPrompt = document.createElement("p");
    taskPrompt.className = "booking-task-empty";
    taskPrompt.textContent = "Select a category to view its specific tasks and available slots.";
    bookingTaskList.append(taskPrompt);
    const categories = area.taskCategories || [];

    categories.forEach((category) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "booking-category-card";
      card.setAttribute("aria-pressed", String(selectedTaskCategory?.id === category.id));
      card.append(createTaskCategoryIcon(category.icon));
      const label = document.createElement("span");
      label.textContent = category.label;
      const indicator = document.createElement("span");
      indicator.className = "booking-category-card__indicator";
      indicator.setAttribute("aria-hidden", "true");
      indicator.textContent = "›";
      card.append(label, indicator);
      card.addEventListener("click", () => {
        selectedTaskCategory = category;
        renderTaskCategories(area);
        renderTaskList(category);
        continueBooking.disabled = false;
        bookingStatus.textContent = "";
      });
      bookingCategoryGrid.append(card);
    });

    if (selectedTaskCategory) renderTaskList(selectedTaskCategory);
  }

  function setVenueListOpen(open, focusList = false) {
    deploymentVenueOptions.hidden = !open;
    deploymentVenueTrigger.setAttribute("aria-expanded", String(open));
    if (open && focusList) deploymentVenueOptions.querySelector('[role="option"]')?.focus();
  }

  function setAreaListOpen(open, focusList = false) {
    deploymentAreaOptions.hidden = !open;
    deploymentAreaTrigger.setAttribute("aria-expanded", String(open));
    if (open && focusList) deploymentAreaOptions.querySelector('[role="option"]')?.focus();
  }

  function setVenueTriggerLabel(label) {
    deploymentVenueTrigger.replaceChildren(document.createTextNode(label));
    const chevron = document.createElement("span");
    chevron.setAttribute("aria-hidden", "true");
    chevron.textContent = "▾";
    deploymentVenueTrigger.append(chevron);
  }

  function addVenueOption(venue, selected = false) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = venue ? "booking-venue-option" : "booking-venue-option booking-option-placeholder";
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", String(selected));
    option.dataset.placeholder = String(!venue);
    option.tabIndex = -1;
    option.textContent = venue || "Choose a venue";
    option.addEventListener("click", () => {
      deploymentVenue.value = venue;
      setVenueTriggerLabel(venue || "Choose a venue");
      deploymentVenueOptions.querySelectorAll('[role="option"]').forEach((item) => {
        item.setAttribute("aria-selected", String(item === option));
      });
      setVenueListOpen(false);
      continueBooking.disabled = !deploymentArea.value || !deploymentVenue.value;
      selectedTaskCategory = null;
      bookingCategoryGrid.replaceChildren();
      bookingTaskSection.hidden = true;
      bookingTaskList.replaceChildren();
      bookingStatus.textContent = "";
      deploymentVenueTrigger.focus();
    });
    option.addEventListener("keydown", (event) => {
      const options = Array.from(deploymentVenueOptions.querySelectorAll('[role="option"]'));
      const index = options.indexOf(option);
      let nextIndex = null;
      if (event.key === "ArrowDown") nextIndex = Math.min(index + 1, options.length - 1);
      if (event.key === "ArrowUp") nextIndex = Math.max(index - 1, 0);
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = options.length - 1;
      if (event.key === "Escape") {
        setVenueListOpen(false);
        deploymentVenueTrigger.focus();
      }
      if (nextIndex !== null) {
        event.preventDefault();
        options[nextIndex].focus();
        options[nextIndex].scrollIntoView({ block: "nearest" });
      }
    });
    deploymentVenueOptions.append(option);
  }

  function addAreaPlaceholder() {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "booking-venue-option booking-option-placeholder";
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", "true");
    option.dataset.placeholder = "true";
    option.tabIndex = -1;
    option.textContent = "Choose a deployment area";
    option.addEventListener("click", () => {
      deploymentArea.value = "";
      deploymentAreaTriggerText.textContent = "Choose a deployment area";
      deploymentAreaOptions.querySelectorAll('[role="option"]').forEach((item) => {
        item.setAttribute("aria-selected", String(item === option));
      });
      setAreaListOpen(false);
      updateVenueOptions(null);
      deploymentAreaTrigger.focus();
    });
    option.addEventListener("keydown", (event) => handleListboxOptionKeydown(event, option, deploymentAreaOptions, setAreaListOpen, deploymentAreaTrigger));
    deploymentAreaOptions.append(option);
  }

  function handleListboxOptionKeydown(event, option, list, setListOpen, trigger) {
    const options = Array.from(list.querySelectorAll('[role="option"]'));
    const index = options.indexOf(option);
    let nextIndex = null;
    if (event.key === "ArrowDown") nextIndex = Math.min(index + 1, options.length - 1);
    if (event.key === "ArrowUp") nextIndex = Math.max(index - 1, 0);
    if (event.key === "Home") nextIndex = 0;
    if (event.key === "End") nextIndex = options.length - 1;
    if (event.key === "Escape") {
      setListOpen(false);
      trigger.focus();
    }
    if (nextIndex !== null) {
      event.preventDefault();
      options[nextIndex].focus();
      options[nextIndex].scrollIntoView({ block: "nearest" });
    }
  }

  function addAreaOption(area) {
    const option = document.createElement("button");
    option.type = "button";
    option.className = "booking-venue-option";
    option.setAttribute("role", "option");
    option.setAttribute("aria-selected", "false");
    option.tabIndex = -1;
    option.textContent = area.label;
    option.addEventListener("click", () => {
      deploymentArea.value = area.id;
      deploymentAreaTriggerText.textContent = area.label;
      deploymentAreaOptions.querySelectorAll('[role="option"]').forEach((item) => {
        item.setAttribute("aria-selected", String(item === option));
      });
      setAreaListOpen(false);
      bookingStatus.textContent = "";
      updateVenueOptions(area);
      deploymentAreaTrigger.focus();
    });
    option.addEventListener("keydown", (event) => {
      const options = Array.from(deploymentAreaOptions.querySelectorAll('[role="option"]'));
      const index = options.indexOf(option);
      let nextIndex = null;
      if (event.key === "ArrowDown") nextIndex = Math.min(index + 1, options.length - 1);
      if (event.key === "ArrowUp") nextIndex = Math.max(index - 1, 0);
      if (event.key === "Home") nextIndex = 0;
      if (event.key === "End") nextIndex = options.length - 1;
      if (event.key === "Escape") {
        setAreaListOpen(false);
        deploymentAreaTrigger.focus();
      }
      if (nextIndex !== null) {
        event.preventDefault();
        options[nextIndex].focus();
      }
    });
    deploymentAreaOptions.append(option);
  }

  function openBookingFlow(button) {
    const card = button.closest(".event-card");
    const type = button.dataset.bookingType;
    bookingReturnFocus = button;
    bookingTypeLabel.textContent = type === "group" ? "Group sign-up" : "Self sign-up";
    bookingOpportunity.textContent = card.querySelector(".event-card__title")?.textContent.trim() || card.querySelector("h3")?.textContent.trim() || "Volunteer opportunity";
    resetBookingStep();
    bookingModal.classList.add("is-open");
    bookingModal.setAttribute("aria-hidden", "false");
    document.body.classList.add("has-event-modal");
    bookingDialog.focus();
  }

  fetch("data/booking-venues.json")
    .then((response) => {
      if (!response.ok) throw new Error("Could not load booking venue data.");
      return response.json();
    })
    .then((bookingData) => {
      bookingAreas = bookingData.areas;
      addAreaPlaceholder();
      bookingAreas.forEach(addAreaOption);
      deploymentAreaTrigger.disabled = false;
    })
    .catch(() => {
      bookingDataLoadError = true;
      deploymentAreaTriggerText.textContent = "Deployment areas unavailable";
      bookingStatus.textContent = "We could not load the deployment areas. Please refresh the page and try again.";
    });

  function updateVenueOptions(selectedArea) {
    deploymentVenue.value = "";
    deploymentVenueOptions.replaceChildren();
    bookingStatus.textContent = "";
    setVenueTriggerLabel("Choose a venue");
    setVenueListOpen(false);
    selectedTaskCategory = null;
    bookingCategoryGrid.replaceChildren();
    bookingTaskSection.hidden = true;
    bookingTaskList.replaceChildren();

    if (!selectedArea) {
      bookingVenueField.hidden = true;
      continueBooking.disabled = true;
      return;
    }

    bookingVenueField.hidden = false;
    if (selectedArea.venueMode === "select") {
      addVenueOption("", true);
      selectedArea.venues.forEach((venue) => addVenueOption(venue));
      continueBooking.disabled = true;
    } else {
      addVenueOption("", false);
      addVenueOption(selectedArea.venues[0], true);
      deploymentVenue.value = selectedArea.venues[0];
      setVenueTriggerLabel(selectedArea.venues[0]);
      continueBooking.disabled = false;
    }
  }

  deploymentAreaTrigger.addEventListener("click", () => {
    setAreaListOpen(deploymentAreaOptions.hidden, deploymentAreaOptions.hidden);
  });
  deploymentAreaTrigger.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setAreaListOpen(true, true);
    }
  });

  deploymentVenueTrigger.addEventListener("click", () => {
    setVenueListOpen(deploymentVenueOptions.hidden, deploymentVenueOptions.hidden);
  });
  deploymentVenueTrigger.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setVenueListOpen(true, true);
      const options = deploymentVenueOptions.querySelectorAll('[role="option"]');
      if (options.length) options[event.key === "ArrowDown" ? 0 : options.length - 1].focus();
    }
  });

  signupButtons.forEach((button) => button.addEventListener("click", () => openBookingFlow(button)));
  bookingBack.addEventListener("click", () => {
    setBookingStep(1);
    bookingStatus.textContent = "";
  });
  document.querySelector("#closeBookingModal").addEventListener("click", closeBookingFlow);
  document.querySelector("#closeBookingModalFooter").addEventListener("click", closeBookingFlow);
  bookingModal.addEventListener("click", (event) => {
    if (event.target === bookingModal) closeBookingFlow();
  });
  continueBooking.addEventListener("click", () => {
    const selectedArea = bookingAreas.find((area) => area.id === deploymentArea.value);
    if (currentBookingStep === 1) {
      if (!selectedArea || !deploymentVenue.value) return;
      selectedTaskCategory = null;
      renderTaskCategories(selectedArea);
      continueBooking.disabled = true;
      setBookingStep(2);
      bookingStatus.textContent = "Choose a task category to review its volunteer roles and slot counts.";
      bookingCategoryGrid.querySelector("button")?.focus();
      return;
    }
    if (currentBookingStep === 2 && selectedTaskCategory) {
      bookingStatus.textContent = "Step 2 complete. The next registration step will be added later.";
    }
  });
  document.addEventListener("keydown", (event) => {
    if (!bookingModal.classList.contains("is-open")) return;
    if (event.key === "Escape") closeBookingFlow();
    if (event.key === "Tab") {
      const focusable = Array.from(bookingModal.querySelectorAll("button:not([disabled]), select:not([disabled])"))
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
  });
}

const calendarElement = document.querySelector("#calendar");

if (calendarElement) {
  if (!window.FullCalendar) {
    calendarElement.textContent = "The activities calendar could not be loaded. Please try again later.";
    calendarElement.setAttribute("role", "status");
  } else {
    const calendarFilters = Array.from(document.querySelectorAll(".calendar-filter"));
    const calendarWrapper = document.querySelector(".calendar-wrapper");
    const eventModal = document.querySelector("#eventModal");
    const modalDialog = eventModal.querySelector(".event-modal__dialog");
    const registerEvent = document.querySelector("#registerEvent");
    let lastFocusedElement = null;

    // Sample events from the supplied calendar prototype. Replace these with approved listings.
    const volunteerEvents = [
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

    volunteerEvents.forEach((event) => {
      event.color = programColors[event.extendedProps.category] || "#64748b";
      event.textColor = "#17324b";
    });

    function isPastActivity(event) {
      const end = event.end ? new Date(event.end) : new Date(event.start);

      if (event.allDay) {
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        return end <= today;
      }

      return end < new Date();
    }

    const modalFields = {
      title: document.querySelector("#modalTitle"),
      date: document.querySelector("#modalDate"),
      time: document.querySelector("#modalTime"),
      location: document.querySelector("#modalLocation"),
      description: document.querySelector("#modalDescription"),
      program: document.querySelector("#modalProgram"),
    };

    function closeEventModal() {
      eventModal.classList.remove("is-open");
      eventModal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("has-event-modal");
      if (lastFocusedElement) lastFocusedElement.focus();
    }

    function openEventModal(event) {
      lastFocusedElement = document.activeElement;
      modalFields.title.textContent = event.title;
      modalFields.program.textContent = event.extendedProps.program || event.title;
      modalFields.date.textContent = event.start.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
      modalFields.time.textContent = event.extendedProps.time || "To be announced";
      modalFields.location.textContent = event.extendedProps.location || "Location not specified";
      modalFields.description.textContent = event.extendedProps.description || "More details will be announced soon.";
      registerEvent.href = "#contact";
      eventModal.classList.add("is-open");
      eventModal.setAttribute("aria-hidden", "false");
      document.body.classList.add("has-event-modal");
      modalDialog.focus();
    }

    const calendar = new FullCalendar.Calendar(calendarElement, {
      initialView: "dayGridMonth",
      height: 620,
      expandRows: true,
      eventDisplay: "block",
      views: {
        dayGridMonth: { displayEventTime: false },
        timeGridWeek: { displayEventTime: true, displayEventEnd: true },
        listWeek: { displayEventTime: true, displayEventEnd: true },
      },
      eventClassNames(info) {
        return isPastActivity(info.event) ? ["is-past-activity"] : [];
      },
      headerToolbar: {
        left: "prev,next",
        center: "title",
        right: "dayGridMonth,timeGridWeek,listWeek",
      },
      buttonText: { month: "Month", week: "Week", list: "List" },
      events: volunteerEvents,
      datesSet(info) {
        calendarWrapper.classList.toggle("is-list-view", info.view.type.startsWith("list"));
      },
      eventClick(info) {
        openEventModal(info.event);
      },
    });

    calendar.render();

    calendarFilters.forEach((button) => {
      button.addEventListener("click", () => {
        const category = button.dataset.category;
        calendarFilters.forEach((filter) => {
          const active = filter === button;
          filter.classList.toggle("is-active", active);
          filter.setAttribute("aria-pressed", String(active));
        });

        calendar.removeAllEvents();
        volunteerEvents
          .filter((event) => {
            if (category === "all") return true;
            if (category !== "past") return event.extendedProps.category === category;
            return isPastActivity(event);
          })
          .forEach((event) => calendar.addEvent(event));
      });
    });

    document.querySelector("#closeModal").addEventListener("click", closeEventModal);
    document.querySelector("#closeModalBtn").addEventListener("click", closeEventModal);
    eventModal.addEventListener("click", (event) => {
      if (event.target === eventModal) closeEventModal();
    });
    document.addEventListener("keydown", (event) => {
      if (!eventModal.classList.contains("is-open")) return;
      if (event.key === "Escape") closeEventModal();
      if (event.key === "Tab") {
        const focusable = Array.from(eventModal.querySelectorAll("a[href], button:not([disabled])"));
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
  }
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

function bindCarouselArrowStates(arrows) {
  arrows.forEach((arrow) => {
    // Arrow hover and focus states use GSAP so the slider has no competing CSS transitions.
    const setArrowState = (active) => {
      gsap.to(arrow, {
        scale: active ? 1.06 : 1,
        backgroundColor: active ? "#064a9b" : "rgba(255, 255, 255, .72)",
        color: active ? "#fff" : "#064a9b",
        boxShadow: active ? "0 8px 20px rgba(6, 74, 155, .24), 0 0 0 4px rgba(0, 78, 201, .12)" : "0 6px 16px rgba(6, 74, 155, .08)",
        duration: reduceMotion ? 0 : .2,
        overwrite: "auto",
      });
    };
    arrow.addEventListener("pointerenter", () => setArrowState(true));
    arrow.addEventListener("pointerleave", () => setArrowState(false));
    arrow.addEventListener("focus", () => setArrowState(true));
    arrow.addEventListener("blur", () => setArrowState(false));
  });
}

const welcomeSection = document.querySelector(".welcome");
const welcomeEyebrow = document.querySelector(".welcome__copy .eyebrow");
const welcomeTitle = document.querySelector(".welcome h1");
const welcomeDescription = document.querySelector(".welcome__description");
const welcomeButtons = document.querySelector(".welcome .button-row");
const welcomeHeading = document.querySelector(".welcome-carousel__heading");
const welcomeFooter = document.querySelector(".welcome-carousel__footer");
const welcomeCarousel = document.querySelector(".welcome-carousel");
const welcomeViewport = document.querySelector(".welcome-carousel__viewport");
const welcomeTrack = document.querySelector(".welcome-carousel__track");
const welcomeSlides = Array.from(document.querySelectorAll(".welcome-carousel__slide"));
const welcomeCards = Array.from(document.querySelectorAll(".welcome-carousel__card"));
const welcomeArrows = Array.from(document.querySelectorAll(".welcome-carousel__arrow"));
const welcomeCursor = document.querySelector(".welcome-carousel__cursor");
const welcomeStatus = document.querySelector(".welcome-carousel__status");
const welcomeCurrentCounter = document.querySelector(".welcome-carousel__index span");
const welcomePhotos = [
  "Bayanihang QC volunteers gathered together",
  "Volunteers working together",
  "Volunteers serving the community",
];
const WELCOME_AUTOPLAY_DELAY = 4000;
let welcomeIndex = 3;
let welcomeLoopIndex = null;
let welcomeAnimating = false;
let welcomeDragStart = null;
let welcomeDragOffset = 0;
let welcomeActive = false;
let welcomeHasPlayed = false;
let welcomeReady = false;
let welcomeAutoplayPaused = false;
let welcomeAutoplayTimer = null;

function getWelcomeOffset(index) {
  return -welcomeSlides[index].offsetLeft;
}

function setWelcomeCardStates(animate = false) {
  welcomeSlides.forEach((slide, index) => {
    const active = index === welcomeIndex;
    const next1 = index === welcomeIndex + 1;
    const next2 = index === welcomeIndex + 2;
    const options = {
      scale: active ? 1 : next1 ? .96 : .92,
      rotationY: active ? 0 : next1 ? -3 : next2 ? -5 : 0,
      duration: animate && !reduceMotion ? .48 : 0,
      ease: "power3.out",
      overwrite: "auto",
    };
    if (welcomeReady) options.opacity = active ? 1 : next1 ? .65 : next2 ? .42 : .25;
    if (animate && !reduceMotion) gsap.to(slide, options);
    else gsap.set(slide, options);
  });
}

function updateWelcomeStatus() {
  const photoIndex = ((welcomeIndex - 3) % 3 + 3) % 3;
  welcomeCurrentCounter.textContent = `0${photoIndex + 1}`;
  welcomeStatus.textContent = `Photo ${photoIndex + 1} of 3: ${welcomePhotos[photoIndex]}`;
}

function stopWelcomeAutoplay() {
  if (welcomeAutoplayTimer !== null) {
    window.clearInterval(welcomeAutoplayTimer);
    welcomeAutoplayTimer = null;
  }
}

function startWelcomeAutoplay() {
  if (reduceMotion || !welcomeActive || welcomeAutoplayPaused || document.hidden || welcomeAutoplayTimer !== null) return;
  welcomeAutoplayTimer = window.setInterval(() => {
    if (!welcomeAnimating && welcomeDragStart === null) {
      moveWelcomeCarousel(1, true);
    }
  }, WELCOME_AUTOPLAY_DELAY);
}

function resetWelcomeAutoplay() {
  stopWelcomeAutoplay();
  startWelcomeAutoplay();
}

function moveWelcomeCarousel(direction, isAuto = false) {
  if (welcomeAnimating) return;
  if (!isAuto) resetWelcomeAutoplay();

  let destination = welcomeIndex + direction;
  welcomeLoopIndex = null;
  if (destination < 3) {
    destination = 2;
    welcomeLoopIndex = 5;
  } else if (destination > 5) {
    destination = 6;
    welcomeLoopIndex = 3;
  }

  welcomeAnimating = true;
  welcomeIndex = destination;
  welcomeDragOffset = 0;
  updateWelcomeStatus();
  setWelcomeCardStates(true);
  gsap.to(welcomeTrack, {
    x: getWelcomeOffset(welcomeIndex),
    duration: reduceMotion ? 0 : .78,
    ease: "power3.inOut",
    overwrite: "auto",
    onComplete: () => {
      if (welcomeLoopIndex !== null) {
        welcomeIndex = welcomeLoopIndex;
        welcomeLoopIndex = null;
        gsap.set(welcomeTrack, { x: getWelcomeOffset(welcomeIndex) });
        setWelcomeCardStates(false);
      }
      welcomeAnimating = false;
    },
  });
}

function settleWelcomeDrag() {
  if (welcomeDragStart === null) return;
  const distance = welcomeDragOffset;
  welcomeDragStart = null;
  welcomeDragOffset = 0;
  welcomeViewport.classList.remove("is-dragging");
  if (Math.abs(distance) > 45) moveWelcomeCarousel(distance < 0 ? 1 : -1);
  else {
    gsap.to(welcomeTrack, { x: getWelcomeOffset(welcomeIndex), duration: reduceMotion ? 0 : .3, ease: "power2.out" });
    resetWelcomeAutoplay();
  }
}

gsap.set(welcomeTrack, { x: getWelcomeOffset(welcomeIndex) });
setWelcomeCardStates();
updateWelcomeStatus();

function enterWelcome() {
  if (welcomeActive) {
    startWelcomeAutoplay();
    return;
  }
  welcomeActive = true;
  if (welcomeHasPlayed) {
    startWelcomeAutoplay();
    return;
  }
  welcomeHasPlayed = true;
  welcomeReady = false;
  gsap.set(welcomeTrack, { x: getWelcomeOffset(welcomeIndex) });

  if (reduceMotion) {
    welcomeReady = true;
    gsap.set([welcomeEyebrow, welcomeTitle, welcomeDescription, welcomeButtons, welcomeHeading, welcomeFooter], { autoAlpha: 1, y: 0 });
    gsap.set(welcomeSlides, { autoAlpha: 1, y: 0 });
    setWelcomeCardStates(false);
    return;
  }

  gsap.set(welcomeSlides, { autoAlpha: 0, y: 48 });
  const introTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });
  introTimeline
    .fromTo(welcomeEyebrow, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: .5 }, 0)
    .fromTo(welcomeTitle, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: .68 }, .12)
    .fromTo(welcomeDescription, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: .62 }, .27)
    .fromTo(welcomeButtons, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: .5 }, .46)
    .fromTo(welcomeHeading, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: .5 }, .34)
    .fromTo(welcomeSlides, { autoAlpha: 0, y: 48 }, { autoAlpha: 1, y: 0, duration: .72, stagger: .11 }, .5)
    .fromTo(welcomeFooter, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .45 }, .92)
    .add(() => {
      welcomeReady = true;
      setWelcomeCardStates(true);
      startWelcomeAutoplay();
    });
}

function leaveWelcome() {
  welcomeActive = false;
  stopWelcomeAutoplay();
}

ScrollTrigger.create({
  trigger: welcomeSection,
  start: "top 75%",
  end: "bottom 25%",
  onEnter: enterWelcome,
  onEnterBack: enterWelcome,
  onLeave: leaveWelcome,
  onLeaveBack: leaveWelcome,
});

welcomeViewport.addEventListener("pointerdown", (event) => {
  if (event.button !== 0 || welcomeAnimating) return;
  welcomeDragStart = event.clientX;
  welcomeDragOffset = 0;
  welcomeViewport.setPointerCapture(event.pointerId);
  welcomeViewport.classList.add("is-dragging");
  stopWelcomeAutoplay();
  gsap.killTweensOf(welcomeTrack);
});
welcomeViewport.addEventListener("pointermove", (event) => {
  if (event.pointerType === "mouse" && finePointer) {
    const bounds = welcomeViewport.getBoundingClientRect();
    gsap.to(welcomeCursor, {
      x: event.clientX - bounds.left - 42,
      y: event.clientY - bounds.top - 42,
      autoAlpha: 1,
      scale: 1,
      duration: reduceMotion ? 0 : .2,
      ease: "power2.out",
      overwrite: "auto",
    });
  }

  if (welcomeDragStart === null) return;
  welcomeDragOffset = event.clientX - welcomeDragStart;
  gsap.set(welcomeTrack, { x: getWelcomeOffset(welcomeIndex) + welcomeDragOffset });
});
welcomeViewport.addEventListener("pointerup", settleWelcomeDrag);
welcomeViewport.addEventListener("pointercancel", settleWelcomeDrag);
welcomeViewport.addEventListener("pointerleave", () => {
  if (!reduceMotion) gsap.to(welcomeCursor, { autoAlpha: 0, scale: .85, duration: .18, overwrite: "auto" });
});
welcomeCarousel.addEventListener("pointerenter", () => {
  welcomeAutoplayPaused = true;
  stopWelcomeAutoplay();
});
welcomeCarousel.addEventListener("pointerleave", () => {
  welcomeAutoplayPaused = false;
  startWelcomeAutoplay();
});
welcomeCarousel.addEventListener("focusin", () => {
  welcomeAutoplayPaused = true;
  stopWelcomeAutoplay();
});
welcomeCarousel.addEventListener("focusout", (event) => {
  if (!welcomeCarousel.contains(event.relatedTarget)) {
    welcomeAutoplayPaused = false;
    startWelcomeAutoplay();
  }
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopWelcomeAutoplay();
  else startWelcomeAutoplay();
});
welcomeViewport.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    moveWelcomeCarousel(event.key === "ArrowLeft" ? -1 : 1);
  }
});
document.querySelector(".welcome-carousel__arrow--previous").addEventListener("click", () => moveWelcomeCarousel(-1));
document.querySelector(".welcome-carousel__arrow--next").addEventListener("click", () => moveWelcomeCarousel(1));
welcomeCards.forEach((card) => {
  card.addEventListener("pointerenter", () => {
    if (!reduceMotion) gsap.to(card, { scale: 1.035, /* boxShadow: "0 22px 46px rgba(0, 78, 201, .23)", */ duration: .32, ease: "power3.out", overwrite: "auto" });
  });
  card.addEventListener("pointerleave", () => {
    gsap.to(card, { scale: 1, /* boxShadow: "0 14px 34px rgba(33, 55, 74, .13)", */ duration: reduceMotion ? 0 : .32, ease: "power3.out", overwrite: "auto" });
  });
});
bindCarouselArrowStates(welcomeArrows);
window.addEventListener("resize", () => {
  gsap.killTweensOf(welcomeTrack);
  if (welcomeLoopIndex !== null) {
    welcomeIndex = welcomeLoopIndex;
    welcomeLoopIndex = null;
    updateWelcomeStatus();
  }
  welcomeAnimating = false;
  welcomeDragStart = null;
  welcomeDragOffset = 0;
  welcomeViewport.classList.remove("is-dragging");
  gsap.set(welcomeTrack, { x: getWelcomeOffset(welcomeIndex) });
  setWelcomeCardStates(false);
});

const departmentLogoElements = Array.from(document.querySelectorAll(".department-logo"));
const departmentLogoPool = [
  {
    src: "assets/Quezon City Public Library.png",
    alt: "Quezon City Public Library",
  },
  {
    src: "assets/Barangay and Community Relations Department.png",
    alt: "Barangay and Community Relations Department",
  },
  {
    src: "assets/Department of Sanitation and Cleanup Works of Quezon City.png",
    alt: "Department of Sanitation and Cleanup Works of Quezon City",
  },
  {
    src: "assets/Quezon City Fire District.png",
    alt: "Quezon City Fire District",
  },
  {
    src: "assets/Quezon City Sports Development Office.png",
    alt: "Quezon City Sports Development Office",
  },
  {
    src: "assets/Quezon City Tourism Department.png",
    alt: "Quezon City Tourism Department",
  },
  {
    src: "assets/SSDD.png",
    alt: "Social Services Development Department",
  },
];

if (departmentLogoElements.length === 6 && !reduceMotion) {
  departmentLogoPool.forEach((logo) => {
    const preload = new Image();
    preload.src = logo.src;
  });

  // Tracks which logo is currently displayed in each slot
  const activeDepartmentLogos = departmentLogoPool.slice(0, 6);
  // Single logo waiting in reserve (starts as SSDD.png)
  let queuedDepartmentLogo = departmentLogoPool[6];

  // Interval between each slot swap: 1.2s stagger, then 2s pause after the last slot
  // before wrapping around, matching the 8s / 1.2s stagger spec
  const slotStepDelaysMs = [1200, 1200, 1200, 1200, 1200, 2000];
  let currentSlotIndex = 0;

  const swapDepartmentSlot = (slotIndex) => {
    if (document.hidden) {
      window.setTimeout(() => swapDepartmentSlot(slotIndex), 1000);
      return;
    }

    const logoImage = departmentLogoElements[slotIndex];
    if (!logoImage) return;

    const incomingLogo = queuedDepartmentLogo;
    const outgoingLogo = activeDepartmentLogos[slotIndex];

    // Fade out (500ms matching reference)
    logoImage.classList.add("is-fading");

    window.setTimeout(() => {
      // Swap src and alt at opacity 0
      logoImage.src = incomingLogo.src;
      logoImage.alt = incomingLogo.alt;
      activeDepartmentLogos[slotIndex] = incomingLogo;
      queuedDepartmentLogo = outgoingLogo;

      // Fade in on next frame
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          logoImage.classList.remove("is-fading");
        });
      });

      // Schedule the next slot swap after the stagger delay
      const nextSlotIndex = (slotIndex + 1) % departmentLogoElements.length;
      window.setTimeout(() => swapDepartmentSlot(nextSlotIndex), slotStepDelaysMs[slotIndex]);
    }, 500);
  };

  // Start first swap after initial delay
  window.setTimeout(() => swapDepartmentSlot(currentSlotIndex), 1200);
}

const storySection = document.querySelector("#why-volunteer");
const storyAmbient = document.querySelector(".why-volunteer__ambient");
const storyEyebrow = document.querySelector(".why-volunteer__eyebrow");
const storyTitle = document.querySelector(".why-volunteer__title");
const storyDescription = document.querySelector(".why-volunteer__intro");
const storyCta = document.querySelector(".why-volunteer__cta");
const storyVisualHeading = document.querySelector(".why-volunteer__visual-heading");
const storyFooter = document.querySelector(".impact-slider__footer");
const impactViewport = document.querySelector(".impact-slider__viewport");
const impactTrack = document.querySelector(".impact-slider__track");
const impactSlides = Array.from(document.querySelectorAll(".impact-slider__slide"));
const impactCards = Array.from(document.querySelectorAll(".impact-slider__card"));
const impactArrows = Array.from(document.querySelectorAll(".impact-slider__arrow"));
const impactCursor = document.querySelector(".impact-slider__cursor");
const impactSlider = document.querySelector(".impact-slider");
const impactStatus = document.querySelector(".impact-slider__status");
const impactCurrentCounter = document.querySelector(".why-volunteer__visual-index span");
const IMPACT_CARD_COUNT = 4;
const IMPACT_AUTOPLAY_DELAY = 4000;
let impactIndex = IMPACT_CARD_COUNT;
let impactDragStart = null;
let impactDragOffset = 0;
let impactAnimating = false;
let impactLoopIndex = null;
let impactAutoplayTimer = null;
let impactAutoplayPaused = false;
let storyActive = false;
let storyHasPlayed = false;
let storyReady = false;
let ambientTween;

gsap.registerPlugin(ScrollTrigger);

const activitiesCalendarSection = document.querySelector(".activities-calendar");

if (activitiesCalendarSection && !reduceMotion) {
  const calendarHeading = activitiesCalendarSection.querySelector(".section-heading");
  const calendarFilterButtons = Array.from(activitiesCalendarSection.querySelectorAll(".calendar-filter"));
  const calendarPanel = activitiesCalendarSection.querySelector(".calendar-wrapper");

  const calendarReveal = gsap.timeline({
    scrollTrigger: {
      trigger: activitiesCalendarSection,
      start: "top 78%",
      once: true,
    },
    defaults: { ease: "power3.out" },
  });

  calendarReveal
    .fromTo(calendarHeading, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: .65 })
    .fromTo(calendarFilterButtons, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: .42, stagger: .06 }, "-=.32")
    .fromTo(calendarPanel, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: .68 }, "-=.2");
}

const howToSection = document.querySelector(".how-to");
const howToGlow = howToSection?.querySelector(".section-glow--mint");
const howToBlobLeft = howToSection?.querySelector(".how-to__blob--left");
const howToBlobRight = howToSection?.querySelector(".how-to__blob--right");
const howToEyebrow = howToSection?.querySelector(".section-heading--green .eyebrow");
const howToTitle = howToSection?.querySelector(".section-heading--green h2");
const howToDescription = howToSection?.querySelector(".section-heading--green > p:last-child");
const howToSteps = howToSection ? Array.from(howToSection.querySelectorAll(".step")) : [];
const howToStepIcons = howToSection ? Array.from(howToSection.querySelectorAll(".step > img")) : [];
const howToCta = howToSection?.querySelector(".how-to__inner > .button");

let howToIntroPlayed = false;

function revealHowToSection() {
  if (howToIntroPlayed) return;
  howToIntroPlayed = true;

  const timeline = gsap.timeline({ defaults: { ease: "power3.out" } });
  timeline
    .to(howToBlobLeft, { autoAlpha: 1, x: 0, y: 0, duration: .75 }, 0)
    .to(howToBlobRight, { autoAlpha: 1, x: 0, y: 0, duration: .75 }, 0)
    .to(howToEyebrow, { autoAlpha: 1, y: 0, duration: .45 }, 0)
    .to(howToTitle, { autoAlpha: 1, y: 0, duration: .6 }, .1)
    .to(howToDescription, { autoAlpha: 1, y: 0, duration: .56 }, .22)
    .to(howToSteps, { autoAlpha: 1, y: 0, scale: 1, duration: .6, stagger: .11 }, .34)
    .to(howToStepIcons, { scale: 1, rotation: 0, duration: .6, stagger: .11, ease: "back.out(1.7)" }, .38)
    .to(howToCta, { autoAlpha: 1, y: 0, duration: .5 }, .74);
}

if (howToSection && !reduceMotion) {
  if (howToBlobLeft) gsap.set(howToBlobLeft, { autoAlpha: 0, x: -32, y: 32 });
  if (howToBlobRight) gsap.set(howToBlobRight, { autoAlpha: 0, x: 32, y: 32 });
  gsap.set([howToEyebrow, howToTitle, howToDescription, howToCta], { autoAlpha: 0, y: 24 });
  gsap.set(howToSteps, { autoAlpha: 0, y: 32, scale: .96 });
  gsap.set(howToStepIcons, { scale: .72, rotation: -8 });

  ScrollTrigger.create({
    trigger: howToSection,
    start: "top 75%",
    onEnter: revealHowToSection,
    onEnterBack: revealHowToSection,
  });

  if (howToGlow) {
    gsap.fromTo(
      howToGlow,
      { yPercent: -6, scale: .98 },
      {
        yPercent: 8,
        scale: 1.04,
        ease: "none",
        scrollTrigger: {
          trigger: howToSection,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );
  }
}

const partnerGrid = document.querySelector(".partner-grid");
const partnerSection = document.querySelector(".partners");
const partnerCopy = partnerSection.querySelector(".partners__copy");
const partnerTitle = partnerCopy.querySelector("h2");
const partnerDescription = partnerCopy.querySelector("p");
const partnerLogoAssets = [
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
const partnerCells = Array.from(partnerGrid.querySelectorAll(".partner-cell"));

function shufflePartnerLogos(logos) {
  const shuffledLogos = [...logos];

  for (let index = shuffledLogos.length - 1; index > 0; index -= 1) {
    const swapIndex = Math.floor(Math.random() * (index + 1));
    [shuffledLogos[index], shuffledLogos[swapIndex]] = [shuffledLogos[swapIndex], shuffledLogos[index]];
  }

  return shuffledLogos;
}

const shuffledPartnerLogos = shufflePartnerLogos(partnerLogoAssets);
const partnerCellStates = partnerCells.map((cell, index) => {
  const currentImage = cell.querySelector(".partner-cell__logo--current");
  const currentLogo = shuffledPartnerLogos[index];
  currentImage.src = currentLogo.src;

  return {
    cell,
    currentImage,
    nextImage: cell.querySelector(".partner-cell__logo--next"),
    currentLogo,
  };
});
const availablePartnerLogos = shuffledPartnerLogos.slice(partnerCells.length);

if (!reduceMotion) {
  partnerGrid.classList.add("is-rotating");

  function rotatePartnerCell(cellState, onComplete) {
    const nextLogo = availablePartnerLogos.shift();
    const outgoingLogo = cellState.currentLogo;
    const travelDistance = cellState.cell.clientHeight;
    cellState.nextImage.src = nextLogo.src;

    gsap.set(cellState.nextImage, { y: travelDistance, autoAlpha: 0 });
    gsap.timeline({
      onComplete: () => {
        const outgoingImage = cellState.currentImage;
        const incomingImage = cellState.nextImage;

        outgoingImage.classList.replace("partner-cell__logo--current", "partner-cell__logo--next");
        incomingImage.classList.replace("partner-cell__logo--next", "partner-cell__logo--current");
        cellState.currentImage = incomingImage;
        cellState.nextImage = outgoingImage;
        cellState.currentLogo = nextLogo;

        gsap.set(cellState.currentImage, { clearProps: "transform,opacity,visibility" });
        gsap.set(cellState.nextImage, { clearProps: "transform,opacity,visibility" });
        availablePartnerLogos.push(outgoingLogo);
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

  function rotatePartnerGrid() {
    let nextCellIndex = 0;
    let completedCells = 0;

    function scheduleNextCell() {
      if (nextCellIndex === partnerCellStates.length) return;
      if (availablePartnerLogos.length === 0) {
        gsap.delayedCall(.06, scheduleNextCell);
        return;
      }

      const cellState = partnerCellStates[nextCellIndex];
      nextCellIndex += 1;
      rotatePartnerCell(cellState, () => {
        completedCells += 1;
        if (completedCells === partnerCellStates.length) {
          gsap.delayedCall(2.4, rotatePartnerGrid);
        }
      });

      gsap.delayedCall(.12, scheduleNextCell);
    }

    scheduleNextCell();
  }

  gsap.delayedCall(1.8, rotatePartnerGrid);
}

let partnerIntroPlayed = false;

function revealPartnerSection() {
  if (partnerIntroPlayed) return;
  partnerIntroPlayed = true;

  gsap.timeline({ defaults: { ease: "power3.out" } })
    .to(partnerTitle, { autoAlpha: 1, y: 0, duration: .56 }, 0)
    .to(partnerDescription, { autoAlpha: 1, y: 0, duration: .56 }, .13)
    .to(partnerGrid, { autoAlpha: 1, y: 0, duration: .62 }, .27);
}

if (!reduceMotion) {
  gsap.set([partnerTitle, partnerDescription, partnerGrid], { autoAlpha: 0, y: 22 });
  ScrollTrigger.create({
    trigger: partnerSection,
    start: "top 75%",
    onEnter: revealPartnerSection,
    onEnterBack: revealPartnerSection,
  });
}

function getImpactOffset(index) {
  return -impactSlides[index].offsetLeft;
}

function updateImpactStatus() {
  const cardIndex = ((impactIndex - IMPACT_CARD_COUNT) % IMPACT_CARD_COUNT + IMPACT_CARD_COUNT) % IMPACT_CARD_COUNT;
  const caption = impactSlides[cardIndex + IMPACT_CARD_COUNT].querySelector("figcaption");
  const description = caption ? caption.textContent.replace(/^\s*0\d\s*/, "").trim() : "";
  impactCurrentCounter.textContent = `0${cardIndex + 1}`;
  impactStatus.textContent = `Reason ${cardIndex + 1} of ${IMPACT_CARD_COUNT}: ${description}`;
}

function updateImpactCardStates(animate) {
  impactSlides.forEach((slide, index) => {
    const active = index === impactIndex;
    const next1 = index === impactIndex + 1;
    const next2 = index === impactIndex + 2;
    const motion = {
      scale: active ? 1 : next1 ? .96 : .92,
      rotationY: active ? 0 : next1 ? -3 : next2 ? -5 : 0,
      duration: animate && !reduceMotion ? .48 : 0,
      ease: "power3.out",
      overwrite: "auto",
    };
    if (storyReady) motion.opacity = active ? 1 : next1 ? .65 : next2 ? .42 : .25;

    if (animate && !reduceMotion) gsap.to(slide, motion);
    else gsap.set(slide, motion);
  });
}

function setImpactPosition(animate) {
  const targetX = getImpactOffset(impactIndex) + impactDragOffset;
  if (animate && !reduceMotion) {
    gsap.to(impactTrack, { x: targetX, duration: .78, ease: "power3.inOut", overwrite: "auto" });
  } else {
    gsap.set(impactTrack, { x: targetX });
  }
}

function updateImpactSliderStatus() {
  updateImpactStatus();
  updateImpactCardStates(true);
}

function stopImpactAutoplay() {
  if (impactAutoplayTimer !== null) {
    window.clearInterval(impactAutoplayTimer);
    impactAutoplayTimer = null;
  }
}

function startImpactAutoplay() {
  if (reduceMotion || !storyActive || impactAutoplayPaused || document.hidden || impactAutoplayTimer !== null) return;
  impactAutoplayTimer = window.setInterval(() => {
    if (!impactAnimating && impactDragStart === null) {
      moveImpactSlider(1, true);
    }
  }, IMPACT_AUTOPLAY_DELAY);
}

function resetImpactAutoplay() {
  stopImpactAutoplay();
  startImpactAutoplay();
}

function moveImpactSlider(direction, isAuto = false) {
  if (impactAnimating) return;
  if (!isAuto) resetImpactAutoplay();

  // Duplicate slides at both ends allow a seamless GSAP loop reset after motion completes.
  let destination = impactIndex + direction;
  impactLoopIndex = null;
  if (destination < IMPACT_CARD_COUNT) {
    destination = IMPACT_CARD_COUNT - 1;
    impactLoopIndex = IMPACT_CARD_COUNT * 2 - 1;
  } else if (destination > IMPACT_CARD_COUNT * 2 - 1) {
    destination = IMPACT_CARD_COUNT * 2;
    impactLoopIndex = IMPACT_CARD_COUNT;
  }

  impactAnimating = true;
  impactIndex = destination;
  impactDragOffset = 0;
  updateImpactSliderStatus();
  gsap.to(impactTrack, {
    x: getImpactOffset(impactIndex),
    duration: reduceMotion ? 0 : .78,
    ease: "power3.inOut",
    overwrite: "auto",
    onComplete: () => {
      if (impactLoopIndex !== null) {
        impactIndex = impactLoopIndex;
        impactLoopIndex = null;
        gsap.set(impactTrack, { x: getImpactOffset(impactIndex) });
        updateImpactStatus();
        updateImpactCardStates(false);
      }
      impactAnimating = false;
    },
  });
}

function enterStory() {
  if (storyActive) {
    ambientTween?.resume();
    startImpactAutoplay();
    return;
  }
  storyActive = true;
  storySection.classList.add("is-active");
  if (storyHasPlayed) {
    ambientTween?.resume();
    startImpactAutoplay();
    return;
  }
  storyHasPlayed = true;
  storyReady = false;
  gsap.set(impactTrack, { x: getImpactOffset(impactIndex) });

  if (reduceMotion) {
    storyReady = true;
    gsap.set([storyEyebrow, storyTitle, storyDescription, storyCta, storyVisualHeading, storyFooter], { autoAlpha: 1, y: 0 });
    gsap.set(impactSlides, { autoAlpha: 1, y: 0 });
    updateImpactCardStates(false);
    return;
  }

  gsap.set(impactSlides, { autoAlpha: 0, y: 48 });
  // The intro timeline reveals the copy first, then lifts the photo cards in one-by-one.
  const introTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });
  introTimeline
    .fromTo(storyEyebrow, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: .5 }, 0)
    .fromTo(storyTitle, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: .68 }, .12)
    .fromTo(storyDescription, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: .62 }, .27)
    .fromTo(storyCta, { autoAlpha: 0, y: 18 }, { autoAlpha: 1, y: 0, duration: .5 }, .46)
    .fromTo(storyVisualHeading, { autoAlpha: 0, y: 14 }, { autoAlpha: 1, y: 0, duration: .5 }, .34)
    .fromTo(impactSlides, { autoAlpha: 0, y: 48 }, { autoAlpha: 1, y: 0, duration: .72, stagger: .11 }, .5)
    .fromTo(storyFooter, { autoAlpha: 0, y: 12 }, { autoAlpha: 1, y: 0, duration: .45 }, .92)
    .add(() => {
      storyReady = true;
      updateImpactCardStates(true);
      startImpactAutoplay();
    });

  // Keep the color field drifting only while the fixed story overlay is active.
  ambientTween = gsap.to(storyAmbient, {
    xPercent: -7,
    yPercent: 4,
    scale: 1.04,
    duration: 12,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
  });
}

function leaveStory() {
  storyActive = false;
  ambientTween?.pause();
  stopImpactAutoplay();
}

ScrollTrigger.create({
  trigger: storySection,
  start: "top 75%",
  end: "bottom 25%",
  onEnter: enterStory,
  onEnterBack: enterStory,
  onLeave: leaveStory,
  onLeaveBack: leaveStory,
});

window.addEventListener("pageshow", () => ScrollTrigger.refresh());

impactViewport.addEventListener("pointerdown", (event) => {
  if (event.button !== 0 || impactAnimating) return;
  impactDragStart = event.clientX;
  impactDragOffset = 0;
  impactViewport.setPointerCapture(event.pointerId);
  impactViewport.classList.add("is-dragging");
  stopImpactAutoplay();
  gsap.killTweensOf(impactTrack);
});

impactViewport.addEventListener("pointermove", (event) => {
  if (event.pointerType === "mouse" && finePointer) {
    const bounds = impactViewport.getBoundingClientRect();
    // The DRAG label follows the pointer while GSAP translates the track during a gesture.
    gsap.to(impactCursor, {
      x: event.clientX - bounds.left - 42,
      y: event.clientY - bounds.top - 42,
      autoAlpha: 1,
      scale: 1,
      duration: reduceMotion ? 0 : .2,
      ease: "power2.out",
      overwrite: "auto",
    });
  }

  if (impactDragStart === null) return;
  impactDragOffset = event.clientX - impactDragStart;
  gsap.set(impactTrack, { x: getImpactOffset(impactIndex) + impactDragOffset });
});

function finishImpactDrag() {
  if (impactDragStart === null) return;
  const distance = impactDragOffset;
  impactDragStart = null;
  impactDragOffset = 0;
  impactViewport.classList.remove("is-dragging");
  if (Math.abs(distance) > 45) moveImpactSlider(distance < 0 ? 1 : -1);
  else {
    setImpactPosition(true);
    resetImpactAutoplay();
  }
}

impactSlider.addEventListener("pointerenter", () => {
  impactAutoplayPaused = true;
  stopImpactAutoplay();
});
impactSlider.addEventListener("pointerleave", () => {
  impactAutoplayPaused = false;
  startImpactAutoplay();
});
impactSlider.addEventListener("focusin", () => {
  impactAutoplayPaused = true;
  stopImpactAutoplay();
});
impactSlider.addEventListener("focusout", (event) => {
  if (!impactSlider.contains(event.relatedTarget)) {
    impactAutoplayPaused = false;
    startImpactAutoplay();
  }
});
document.addEventListener("visibilitychange", () => {
  if (document.hidden) stopImpactAutoplay();
  else startImpactAutoplay();
});

impactViewport.addEventListener("pointerup", finishImpactDrag);
impactViewport.addEventListener("pointercancel", finishImpactDrag);
impactViewport.addEventListener("pointerleave", () => {
  if (!reduceMotion) gsap.to(impactCursor, { autoAlpha: 0, scale: .85, duration: .18, overwrite: "auto" });
});
impactViewport.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    moveImpactSlider(event.key === "ArrowLeft" ? -1 : 1);
  }
});

document.querySelector(".impact-slider__arrow--previous").addEventListener("click", () => moveImpactSlider(-1));
document.querySelector(".impact-slider__arrow--next").addEventListener("click", () => moveImpactSlider(1));

// impactCards.forEach((card) => {
//   // Hover lifts each photo and adds a restrained Bayanihang-blue glow.
//   // card.addEventListener("pointerenter", () => {
//   //   if (!reduceMotion) gsap.to(card, { scale: 1.035, boxShadow: "0 22px 46px rgba(0, 78, 201, .23)", duration: .32, ease: "power3.out", overwrite: "auto" });
//   // });
//   card.addEventListener("pointerleave", () => {
//     gsap.to(card, { scale: 1, boxShadow: "0 14px 34px rgba(33, 55, 74, .13)", duration: reduceMotion ? 0 : .32, ease: "power3.out", overwrite: "auto" });
//   });
// });

bindCarouselArrowStates(impactArrows);

// Match the card glow on the primary action while keeping hover motion in GSAP.
storyCta.addEventListener("pointerenter", () => {
  if (!reduceMotion) gsap.to(storyCta, { y: -3, boxShadow: "0 15px 32px rgba(0, 78, 201, .24)", duration: .24, overwrite: "auto" });
});
storyCta.addEventListener("pointerleave", () => {
  gsap.to(storyCta, { y: 0, boxShadow: "0 10px 24px rgba(0, 78, 201, .18)", duration: reduceMotion ? 0 : .24, overwrite: "auto" });
});

window.addEventListener("resize", () => {
  gsap.killTweensOf(impactTrack);
  if (impactLoopIndex !== null) {
    impactIndex = impactLoopIndex;
    impactLoopIndex = null;
    updateImpactStatus();
    updateImpactCardStates(false);
  }
  impactAnimating = false;
  impactDragOffset = 0;
  gsap.set(impactTrack, { x: getImpactOffset(impactIndex) });
  ScrollTrigger.refresh();
});
