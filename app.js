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
  const registrationToast = document.querySelector("#registrationToast");
  const registrationToastMessage = document.querySelector("#registrationToastMessage");
  const registrationToastClose = document.querySelector("#registrationToastClose");
  let registrationToastTimer = null;

  function dismissRegistrationToast() {
    window.clearTimeout(registrationToastTimer);
    registrationToast.classList.remove("is-visible");
    window.setTimeout(() => { registrationToast.hidden = true; }, 220);
  }

  function showRegistrationToast(message) {
    window.clearTimeout(registrationToastTimer);
    registrationToastMessage.textContent = message;
    registrationToast.hidden = false;
    requestAnimationFrame(() => registrationToast.classList.add("is-visible"));
    registrationToastTimer = window.setTimeout(dismissRegistrationToast, 9000);
  }

  registrationToastClose.addEventListener("click", dismissRegistrationToast);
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
  const bookingStepFive = document.querySelector("#bookingStepFive");
  const bookingStepSix = document.querySelector("#bookingStepSix");
  const bookingStepSeven = document.querySelector("#bookingStepSeven");
  const bookingVolunteerForm = document.querySelector("#bookingVolunteerForm");
  const bookingContactNumberInput = bookingVolunteerForm.elements.contactNumber;
  const bookingContactNumberError = document.querySelector("#bookingContactNumberError");
  const bookingAgeInput = bookingVolunteerForm.elements.age;
  const bookingAgeError = document.querySelector("#bookingAgeError");
  const bookingVolunteerFormStatus = document.querySelector("#bookingVolunteerFormStatus");
  const bookingReviewSummary = document.querySelector("#bookingReviewSummary");
  const bookingCalendarDays = document.querySelector("#bookingCalendarDays");
  const bookingCalendarMonth = document.querySelector("#bookingCalendarMonth");
  const bookingCalendarPrevious = document.querySelector("#bookingCalendarPrevious");
  const bookingCalendarNext = document.querySelector("#bookingCalendarNext");
  const bookingShiftList = document.querySelector("#bookingShiftList");
  const bookingShiftDateHeading = document.querySelector("#bookingShiftDateHeading");
  const bookingScheduleAcknowledgment = document.querySelector("#bookingScheduleAcknowledgment");
  const bookingScheduleAcknowledgmentConfirm = document.querySelector("#bookingScheduleAcknowledgmentConfirm");
  const bookingDiscardConfirmation = document.querySelector("#bookingDiscardConfirmation");
  const bookingKeepRegistration = document.querySelector("#bookingKeepRegistration");
  const bookingConfirmDiscard = document.querySelector("#bookingConfirmDiscard");
  const bookingUnconfirmConfirmation = document.querySelector("#bookingUnconfirmConfirmation");
  const bookingKeepMemberConfirmed = document.querySelector("#bookingKeepMemberConfirmed");
  const bookingReturnMemberToPending = document.querySelector("#bookingReturnMemberToPending");
  const bookingCloseButton = document.querySelector("#closeBookingModal");
  const bookingModalDialog = bookingModal.querySelector(".booking-modal__dialog");
  const bookingStepper = document.querySelector("#bookingStepper");
  const bookingGroupStepOne = document.querySelector("#bookingGroupStepOne");
  const bookingGroupStepTwo = document.querySelector("#bookingGroupStepTwo");
  const bookingGroupStepThree = document.querySelector("#bookingGroupStepThree");
  const bookingGroupName = document.querySelector("#bookingGroupName");
  const bookingGroupWorkbook = document.querySelector("#bookingGroupWorkbook");
  const bookingGroupUploadStatus = document.querySelector("#bookingGroupUploadStatus");
  const bookingGroupMembersIntro = document.querySelector("#bookingGroupMembersIntro");
  const bookingGroupMembers = document.querySelector("#bookingGroupMembers");
  const bookingGroupSubmissionBody = document.querySelector("#bookingGroupSubmissionBody");
  const bookingGroupReviewSummary = document.querySelector("#bookingGroupReviewSummary");
  const bookingStepperItems = Array.from(document.querySelectorAll(".booking-stepper [data-step]"));
  const bookingCategoryGrid = document.querySelector("#bookingCategoryGrid");
  const bookingTaskSection = document.querySelector("#bookingTaskSection");
  const bookingTaskHeading = document.querySelector("#bookingTaskHeading");
  const bookingTaskList = document.querySelector("#bookingTaskList");
  const signupButtons = document.querySelectorAll(".event-card__signup");
  let bookingAreas = [];
  let bookingReturnFocus = null;
  let discardConfirmationReturnFocus = null;
  let unconfirmMember = null;
  let bookingDataLoadError = false;
  let currentBookingStep = 1;
  let activeBookingType = "self";
  let groupWorkbookData = null;
  let groupWorkbookValidating = false;
  let groupFileValidationId = 0;
  let groupEditingMemberId = null;
  let selectedTaskCategory = null;
  let primaryDeploymentAreaId = "";
  let primaryDeploymentVenueName = "";
  let primaryTaskCategory = null;
  let secondaryDeploymentAreaId = "";
  let secondaryDeploymentVenueName = "";
  let secondaryTaskCategory = null;
  let shiftScheduleData = null;
  let shiftScheduleLoadError = false;
  let activeShiftDate = null;
  let visibleShiftMonth = null;
  const selectedShifts = new Set();
  const minimumShiftSelections = 7;
  const maximumShiftSelections = 10;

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

  function updateVolunteerFormValidity() {
    const namePattern = /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u;
    [
      [bookingVolunteerForm.elements.firstName, document.querySelector("#bookingFirstNameError")],
      [bookingVolunteerForm.elements.lastName, document.querySelector("#bookingLastNameError")],
      [bookingVolunteerForm.elements.emergencyContactName, document.querySelector("#bookingEmergencyNameError")],
    ].forEach(([input, error]) => {
      const value = input.value.trim();
      const invalidName = value.length > 0 && !namePattern.test(value);
      input.setCustomValidity(invalidName ? "Use letters only. Spaces, hyphens, apostrophes, and periods are allowed." : "");
      error.hidden = !invalidName;
    });

    const ageValue = bookingAgeInput.value.trim();
    const ageNumber = Number(ageValue);
    const invalidAge = ageValue.length > 0 && (!Number.isInteger(ageNumber) || ageNumber < 16 || ageNumber > 80);
    bookingAgeInput.setCustomValidity(invalidAge ? "Age must be between 16 and 80." : "");
    bookingAgeError.hidden = !invalidAge;

    const phonePattern = /^[0-9+()\s-]*$/;
    [
      [bookingContactNumberInput, bookingContactNumberError],
      [bookingVolunteerForm.elements.emergencyContactNumber, document.querySelector("#bookingEmergencyNumberError")],
    ].forEach(([input, error]) => {
      const value = input.value.trim();
      const digitCount = value.replace(/\D/g, "").length;
      const invalidPhone = value.length > 0 && (!phonePattern.test(value) || digitCount < 7 || digitCount > 15);
      input.setCustomValidity(invalidPhone ? "Enter a valid phone number using digits only, with an optional +, spaces, parentheses, or hyphens." : "");
      error.hidden = !invalidPhone;
    });

    const complete = bookingVolunteerForm.checkValidity();
    if (currentBookingStep === 6) {
      continueBooking.disabled = !complete;
      const missing = [];
      const invalid = [];
      Array.from(bookingVolunteerForm.elements).filter((control) => control.required).forEach((control) => {
        const label = control.closest("label")?.childNodes[0]?.textContent.trim() || control.name;
        if (!String(control.value).trim()) missing.push(label);
        else if (!control.validity.valid) invalid.push(label);
      });
      if (missing.length || invalid.length) {
        const reasons = [];
        if (missing.length) reasons.push(`Complete: ${missing.join(", ")}`);
        if (invalid.length) reasons.push(`Fix: ${invalid.join(", ")}`);
        bookingVolunteerFormStatus.textContent = `You can continue after the volunteer information is valid. ${reasons.join(". ")}.`;
      } else {
        bookingVolunteerFormStatus.textContent = "";
      }
    }
    return complete;
  }

  bookingVolunteerForm.addEventListener("input", updateVolunteerFormValidity);
  bookingVolunteerForm.addEventListener("change", updateVolunteerFormValidity);

  function parseGroupWorkbook(file) {
    if (!window.JSZip) throw new Error("Workbook validation is unavailable. Refresh the page and try again.");
    const ns = "http://schemas.openxmlformats.org/spreadsheetml/2006/main";
    const relNs = "http://schemas.openxmlformats.org/officeDocument/2006/relationships";
    const zipNs = "http://schemas.openxmlformats.org/package/2006/relationships";
    const parser = new DOMParser();
    const parseXml = (xml) => {
      const doc = parser.parseFromString(xml, "application/xml");
      if (doc.getElementsByTagName("parsererror").length) throw new Error("This file is not a readable Excel workbook.");
      return doc;
    };
    const expectedSheets = ["START HERE", "Members", "Member Shifts", "Options"];
    const expectedHeaders = {
      Members: ["Member ID", "First Name", "Last Name", "Email", "Deployment Area", "Venue", "Task Category", "Shifts", "Hours", "42h Check", "Selection Check"],
      "Member Shifts": ["Member ID", "Full Name", "Hours", "Date 1", "Shift 1", "Date 2", "Shift 2", "Date 3", "Shift 3", "Date 4", "Shift 4", "Date 5", "Shift 5", "Date 6", "Shift 6", "Date 7", "Shift 7", "Date 8", "Shift 8", "Date 9", "Shift 9", "Date 10", "Shift 10", "Schedule Check"],
    };

    return window.JSZip.loadAsync(file).then(async (zip) => {
      const workbookFile = zip.file("xl/workbook.xml");
      const relsFile = zip.file("xl/_rels/workbook.xml.rels");
      const stringsFile = zip.file("xl/sharedStrings.xml");
      if (!workbookFile || !relsFile || !stringsFile || !zip.file("xl/styles.xml")) throw new Error("This is not the provided group registration template.");
      const [workbookDoc, relsDoc, stringsDoc] = await Promise.all([
        workbookFile.async("string").then(parseXml),
        relsFile.async("string").then(parseXml),
        stringsFile.async("string").then(parseXml),
      ]);
      const relationshipMap = new Map(Array.from(relsDoc.getElementsByTagNameNS(zipNs, "Relationship"), (rel) => [rel.getAttribute("Id"), rel.getAttribute("Target")]));
      const sheetNodes = Array.from(workbookDoc.getElementsByTagNameNS(ns, "sheet"));
      const sheetNames = sheetNodes.map((sheet) => sheet.getAttribute("name"));
      if (sheetNames.length !== expectedSheets.length || expectedSheets.some((name) => !sheetNames.includes(name))) throw new Error("This is not the provided group registration template. Download the official template and try again.");

      const sharedStrings = Array.from(stringsDoc.getElementsByTagNameNS(ns, "si"), (item) => Array.from(item.getElementsByTagNameNS(ns, "t"), (part) => part.textContent).join(""));
      const parsedSheets = new Map();
      await Promise.all(sheetNodes.map(async (sheetNode) => {
        const target = relationshipMap.get(sheetNode.getAttributeNS(relNs, "id"));
        const path = target.startsWith("/") ? target.slice(1) : `xl/${target}`;
        const sheetFile = zip.file(path);
        if (!sheetFile) throw new Error("This is not the provided group registration template.");
        const sheetDoc = parseXml(await sheetFile.async("string"));
        const cells = new Map();
        const formulas = new Map();
        Array.from(sheetDoc.getElementsByTagNameNS(ns, "c")).forEach((cell) => {
          const ref = cell.getAttribute("r");
          const value = cell.getElementsByTagNameNS(ns, "v")[0]?.textContent || "";
          const formula = cell.getElementsByTagNameNS(ns, "f")[0]?.textContent || "";
          const inline = Array.from(cell.getElementsByTagNameNS(ns, "t"), (part) => part.textContent).join("");
          const decoded = cell.getAttribute("t") === "s" ? sharedStrings[Number(value)] || ""
            : cell.getAttribute("t") === "inlineStr" ? inline
              : value;
          cells.set(ref, String(decoded).trim());
          if (formula) formulas.set(ref, formula);
        });
        parsedSheets.set(sheetNode.getAttribute("name"), { cells, formulas });
      }));

      const memberSheet = parsedSheets.get("Members");
      const shiftSheet = parsedSheets.get("Member Shifts");
      const optionsSheet = parsedSheets.get("Options");
      const getCell = (sheet, reference) => sheet.cells.get(reference) || "";
      const headerColumns = (sheetName, headers) => headers.every((header, index) => {
        let number = index + 1;
        let column = "";
        while (number) {
          const remainder = (number - 1) % 26;
          column = String.fromCharCode(65 + remainder) + column;
          number = Math.floor((number - 1) / 26);
        }
        return getCell(parsedSheets.get(sheetName), `${column}6`) === header;
      });
      if (!headerColumns("Members", expectedHeaders.Members) || !headerColumns("Member Shifts", expectedHeaders["Member Shifts"])) throw new Error("This is not the provided group registration template. Download the official template and try again.");

      const definedNames = new Set(Array.from(workbookDoc.getElementsByTagNameNS(ns, "definedName"), (node) => node.getAttribute("name")));
      if (!["MemberIDs", "DeploymentAreas", "ScheduleDates", "Sports_Venues"].every((name) => definedNames.has(name))) throw new Error("This is not the provided group registration template. Download the official template and try again.");
      if (!["J7", "K7"].every((ref) => memberSheet.formulas.has(ref)) || !["C7", "X7"].every((ref) => shiftSheet.formulas.has(ref))) throw new Error("This is not the provided group registration template. Download the official template and try again.");

      const members = [];
      const incompleteRows = [];
      const memberIds = new Set();
      const allowedDates = new Set(Array.from({ length: 10 }, (_, index) => {
        const date = new Date(Date.UTC(2027, 4, 21 + index));
        return date.toISOString().slice(0, 10);
      }));
      const normalizeDate = (value) => {
        const isoMatch = value.match(/20\d{2}-\d{2}-\d{2}/);
        if (isoMatch) return isoMatch[0];
        if (/^\d+(?:\.\d+)?$/.test(value)) return new Date(Date.UTC(1899, 11, 30) + Number(value) * 86400000).toISOString().slice(0, 10);
        return "";
      };
      const deploymentCombos = [];
      for (let row = 2; row <= 15; row += 1) {
        const area = getCell(optionsSheet, `X${row}`);
        const venue = getCell(optionsSheet, `Y${row}`);
        const category = getCell(optionsSheet, `Z${row}`);
        if (area && venue && category) deploymentCombos.push({ area, venue, category });
      }
      const shiftOptions = [];
      for (let index = 0; index < 10; index += 1) {
        const date = normalizeDate(getCell(optionsSheet, `L${index + 2}`));
        if (!date) continue;
        const shifts = [0, 1, 2].map((shiftIndex) => getCell(optionsSheet, `${String.fromCharCode(77 + index)}${shiftIndex + 2}`)).filter(Boolean);
        shiftOptions.push({ date, shifts });
      }
      for (let row = 7; row <= 16; row += 1) {
        const id = getCell(memberSheet, `A${row}`);
        const fields = ["B", "C", "D", "E", "F", "G"].map((column) => getCell(memberSheet, `${column}${row}`));
        if (!fields.some(Boolean)) continue;
        if (!id || fields.some((field) => !field)) {
          incompleteRows.push(row - 6);
          continue;
        }
        if (memberIds.has(id)) incompleteRows.push(row - 6);
        memberIds.add(id);
        const email = fields[2];
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) incompleteRows.push(row - 6);
        const shiftRow = row;
        const shiftId = getCell(shiftSheet, `A${shiftRow}`);
        const pairs = [];
        const seenPairs = new Set();
        const dateCounts = new Map();
        let partialPair = false;
        for (let pair = 0; pair < 10; pair += 1) {
          const dateColumnNumber = 4 + pair * 2;
          const columnName = (number) => {
            let result = "";
            while (number) {
              const remainder = (number - 1) % 26;
              result = String.fromCharCode(65 + remainder) + result;
              number = Math.floor((number - 1) / 26);
            }
            return result;
          };
          const date = getCell(shiftSheet, `${columnName(dateColumnNumber)}${shiftRow}`);
          const shift = getCell(shiftSheet, `${columnName(dateColumnNumber + 1)}${shiftRow}`);
          if (!date && !shift) continue;
          if (!date || !shift) {
            partialPair = true;
            continue;
          }
          const normalizedDate = normalizeDate(date);
          const validShift = /^(Morning|Midday|Evening)\b/i.test(shift);
          if (!allowedDates.has(normalizedDate) || !validShift) partialPair = true;
          const key = `${normalizedDate || date}|${shift}`;
          if (seenPairs.has(key)) partialPair = true;
          seenPairs.add(key);
          dateCounts.set(normalizedDate, (dateCounts.get(normalizedDate) || 0) + 1);
          pairs.push({ date: normalizedDate || date, shift });
        }
        if (Array.from(dateCounts.values()).some((count) => count > 2)) partialPair = true;
        if (shiftId !== id || partialPair || pairs.length < 7) incompleteRows.push(row - 6);
        const validDeployment = deploymentCombos.some((combo) => combo.area === fields[3] && combo.venue === fields[4] && combo.category === fields[5]);
        if (!validDeployment) incompleteRows.push(row - 6);
        members.push({
          id,
          firstName: fields[0],
          lastName: fields[1],
          email,
          deployment: fields[3],
          venue: fields[4],
          category: fields[5],
          schedule: pairs,
          confirmed: false,
          shifts: pairs.length,
          hours: pairs.length * 6,
        });
      }
      if (!members.length || incompleteRows.length) throw new Error("This template has not been filled out completely. Complete every listed member's details and add at least seven complete date/shift pairs (42 hours) on the Member Shifts sheet.");
      return { members, options: { deploymentCombos, shiftOptions } };
    });
  }

  function updateGroupStepOneValidity() {
    continueBooking.disabled = !bookingGroupName.value.trim() || !groupWorkbookData || groupWorkbookValidating;
  }

  function setGroupUploadStatus(message, state = "") {
    bookingGroupUploadStatus.textContent = message;
    bookingGroupUploadStatus.classList.toggle("is-error", state === "error");
    bookingGroupUploadStatus.classList.toggle("is-success", state === "success");
  }

  function updateGroupReviewValidity() {
    if (activeBookingType !== "group" || currentBookingStep !== 2) return;
    continueBooking.disabled = !groupWorkbookData?.members.length
      || groupEditingMemberId !== null
      || !groupWorkbookData.members.every((member) => member.confirmed);
  }

  function createGroupField(label, value) {
    const field = document.createElement("div");
    field.className = "booking-group-member__field";
    const key = document.createElement("dt");
    key.textContent = label;
    const content = document.createElement("dd");
    content.textContent = value || "—";
    field.append(key, content);
    return field;
  }

  function formatGroupShiftDate(date) {
    return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  }

  function renderGroupMemberEditor(card, member) {
    card.classList.add("is-editing");
    const form = document.createElement("form");
    form.className = "booking-group-member-editor";
    const fields = document.createElement("div");
    fields.className = "booking-group-editor__fields";
    const addInput = (labelText, name, value, type = "text") => {
      const label = document.createElement("label");
      label.className = "booking-volunteer-info__field";
      label.textContent = labelText;
      const input = document.createElement("input");
      input.name = name;
      input.type = type;
      input.value = value || "";
      input.required = true;
      label.append(input);
      fields.append(label);
      return input;
    };
    const firstNameInput = addInput("First Name", "firstName", member.firstName);
    const lastNameInput = addInput("Last Name", "lastName", member.lastName);
    const emailInput = addInput("Email Address", "email", member.email, "email");
    const addSelect = (labelText, name) => {
      const label = document.createElement("label");
      label.className = "booking-volunteer-info__field";
      label.textContent = labelText;
      const select = document.createElement("select");
      select.name = name;
      select.required = true;
      label.append(select);
      fields.append(label);
      return select;
    };
    const deploymentSelect = addSelect("Deployment Area", "deployment");
    const venueSelect = addSelect("Venue", "venue");
    const categorySelect = addSelect("Task Category", "category");
    const addOptions = (select, values, selectedValue) => {
      select.replaceChildren();
      const placeholder = document.createElement("option");
      placeholder.value = "";
      placeholder.textContent = "Choose an option";
      select.append(placeholder);
      values.forEach((value) => {
        const option = document.createElement("option");
        option.value = value;
        option.textContent = value;
        select.append(option);
      });
      select.value = selectedValue || "";
    };
    const deploymentCombos = groupWorkbookData.options.deploymentCombos;
    const areas = Array.from(new Set(deploymentCombos.map((option) => option.area)));
    addOptions(deploymentSelect, areas, member.deployment);
    const refreshVenues = (preferredVenue = "") => {
      const venues = Array.from(new Set(deploymentCombos.filter((option) => option.area === deploymentSelect.value).map((option) => option.venue)));
      addOptions(venueSelect, venues, venues.includes(preferredVenue) ? preferredVenue : "");
      refreshCategories(member.category);
    };
    const refreshCategories = (preferredCategory = "") => {
      const categories = Array.from(new Set(deploymentCombos
        .filter((option) => option.area === deploymentSelect.value && option.venue === venueSelect.value)
        .map((option) => option.category)));
      addOptions(categorySelect, categories, categories.includes(preferredCategory) ? preferredCategory : "");
    };
    refreshVenues(member.venue);
    deploymentSelect.addEventListener("change", () => refreshVenues());
    venueSelect.addEventListener("change", () => refreshCategories());

    const scheduleFieldset = document.createElement("fieldset");
    scheduleFieldset.className = "booking-group-editor__schedule";
    const legend = document.createElement("legend");
    legend.textContent = "Shift / Schedules";
    const hint = document.createElement("p");
    hint.setAttribute("aria-live", "polite");
    const scheduleGrid = document.createElement("div");
    scheduleGrid.className = "booking-group-editor__schedule-grid";
    const selectedShifts = new Set(member.schedule.map((selection) => `${selection.date}|${selection.shift}`));
    groupWorkbookData.options.shiftOptions.forEach(({ date, shifts }) => {
      const dateRow = document.createElement("div");
      dateRow.className = "booking-group-editor__date";
      const dateLabel = document.createElement("strong");
      dateLabel.textContent = formatGroupShiftDate(date);
      dateRow.append(dateLabel);
      shifts.forEach((shift) => {
        const label = document.createElement("label");
        label.className = "booking-group-editor__shift";
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.name = "memberShift";
        checkbox.value = `${date}|${shift}`;
        checkbox.checked = selectedShifts.has(checkbox.value);
        const shiftName = document.createElement("span");
        shiftName.textContent = shift;
        label.append(checkbox, shiftName);
        dateRow.append(label);
        checkbox.addEventListener("change", updateScheduleCheckboxLimit);
      });
      scheduleGrid.append(dateRow);
    });
    function updateScheduleCheckboxLimit() {
      const selectedCount = form.querySelectorAll('input[name="memberShift"]:checked').length;
      hint.textContent = `${selectedCount} of ${maximumShiftSelections} shifts selected. Choose ${minimumShiftSelections}–${maximumShiftSelections} shifts (42–60 hours), with no more than 2 shifts per day.`;
      form.querySelectorAll('input[name="memberShift"]').forEach((checkbox) => {
        checkbox.disabled = !checkbox.checked && selectedCount >= maximumShiftSelections;
      });
    }
    updateScheduleCheckboxLimit();
    scheduleFieldset.append(legend, hint, scheduleGrid);
    const error = document.createElement("p");
    error.className = "booking-group-editor__error";
    error.setAttribute("role", "alert");
    const actions = document.createElement("div");
    actions.className = "booking-group-member__actions booking-group-member__actions--edit";
    const saveButton = document.createElement("button");
    saveButton.type = "submit";
    saveButton.className = "button booking-group-member__confirm";
    saveButton.textContent = "Save";
    const cancelButton = document.createElement("button");
    cancelButton.type = "button";
    cancelButton.className = "button booking-group-member__secondary";
    cancelButton.textContent = "Cancel";
    cancelButton.addEventListener("click", () => {
      groupEditingMemberId = null;
      renderGroupReview();
    });
    actions.append(saveButton, cancelButton);
    form.append(fields, scheduleFieldset, error, actions);
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const namePattern = /^[\p{L}\p{M}][\p{L}\p{M} .'-]*$/u;
      if (!namePattern.test(firstNameInput.value.trim()) || !namePattern.test(lastNameInput.value.trim())) {
        error.textContent = "Enter names using letters, spaces, periods, apostrophes, or hyphens.";
        return;
      }
      if (!form.reportValidity()) return;
      const schedule = Array.from(form.querySelectorAll('input[name="memberShift"]:checked')).map((checkbox) => {
        const [date, ...shiftParts] = checkbox.value.split("|");
        return { date, shift: shiftParts.join("|") };
      });
      const selectedPerDate = new Map();
      schedule.forEach(({ date }) => selectedPerDate.set(date, (selectedPerDate.get(date) || 0) + 1));
      if (schedule.length < 7 || schedule.length > 10 || Array.from(selectedPerDate.values()).some((count) => count > 2)) {
        error.textContent = "Choose between 7 and 10 shifts, with no more than 2 on any date.";
        return;
      }
      member.firstName = firstNameInput.value.trim();
      member.lastName = lastNameInput.value.trim();
      member.email = emailInput.value.trim();
      member.deployment = deploymentSelect.value;
      member.venue = venueSelect.value;
      member.category = categorySelect.value;
      member.schedule = schedule;
      member.shifts = schedule.length;
      member.hours = schedule.length * 6;
      member.confirmed = false;
      groupEditingMemberId = null;
      renderGroupReview();
    });
    card.append(form);
  }

  function renderGroupReview() {
    bookingGroupMembers.replaceChildren();
    bookingGroupSubmissionBody.replaceChildren();
    const members = groupWorkbookData.members;
    const confirmedCount = members.filter((member) => member.confirmed).length;
    bookingGroupMembersIntro.textContent = `${members.length} ${members.length === 1 ? "member" : "members"} in ${bookingGroupName.value.trim()} · ${confirmedCount} of ${members.length} confirmed. Review each member and confirm their details to continue.`;
    members.forEach((member, index) => {
      const summaryRow = document.createElement("tr");
      [
        `${member.firstName} ${member.lastName}`,
        member.email,
        member.deployment,
        member.venue,
        member.category,
        `${member.shifts} (${member.hours} hrs)`,
      ].forEach((value) => {
        const cell = document.createElement("td");
        cell.textContent = value;
        summaryRow.append(cell);
      });
      bookingGroupSubmissionBody.append(summaryRow);
      const card = document.createElement("article");
      card.className = "booking-group-member-card";
      const heading = document.createElement("header");
      heading.className = "booking-group-member-card__header";
      const title = document.createElement("h4");
      title.textContent = `Member ${index + 1}`;
      const status = document.createElement("span");
      status.className = `booking-group-member-card__status${member.confirmed ? " is-confirmed" : ""}`;
      status.textContent = member.confirmed ? "Confirmed" : "Pending confirmation";
      heading.append(title, status);
      card.append(heading);
      if (groupEditingMemberId === member.id) {
        renderGroupMemberEditor(card, member);
      } else {
        const details = document.createElement("dl");
        details.className = "booking-group-member__details";
        [
          ["Full Name", `${member.firstName} ${member.lastName}`],
          ["Email", member.email],
          ["Deployment Area", member.deployment],
          ["Venue", member.venue],
          ["Task Category", member.category],
        ].forEach(([label, value]) => details.append(createGroupField(label, value)));
        const scheduleField = document.createElement("div");
        scheduleField.className = "booking-group-member__schedule";
        const scheduleLabel = document.createElement("dt");
        scheduleLabel.textContent = "Shift / Schedules";
        const scheduleList = document.createElement("dd");
        member.schedule.forEach(({ date, shift }) => {
          const line = document.createElement("span");
          line.textContent = `${formatGroupShiftDate(date)} — ${shift}`;
          scheduleList.append(line);
        });
        const total = document.createElement("strong");
        total.textContent = `${member.shifts} shifts / ${member.hours} hours`;
        scheduleList.append(total);
        scheduleField.append(scheduleLabel, scheduleList);
        details.append(scheduleField);
        card.append(details);
        const actions = document.createElement("div");
        actions.className = "booking-group-member__actions";
        const confirmButton = document.createElement("button");
        confirmButton.type = "button";
        confirmButton.className = `button ${member.confirmed ? "booking-group-member__secondary" : "booking-group-member__confirm"}`;
        confirmButton.textContent = member.confirmed ? "Undo confirmation" : "Confirm";
        confirmButton.dataset.memberId = member.id;
        confirmButton.addEventListener("click", () => {
          if (member.confirmed) {
            showUnconfirmConfirmation(member);
          } else {
            member.confirmed = true;
            renderGroupReview();
          }
        });
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "button booking-group-member__secondary";
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => {
          groupEditingMemberId = member.id;
          renderGroupReview();
        });
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "button booking-group-member__delete";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => {
          groupWorkbookData.members.splice(index, 1);
          groupEditingMemberId = null;
          renderGroupReview();
        });
        actions.append(deleteButton, editButton, confirmButton);
        card.append(actions);
      }
      bookingGroupMembers.append(card);
    });
    bookingGroupReviewSummary.replaceChildren();
    const summaryCard = document.createElement("section");
    summaryCard.className = "booking-review__card booking-review__card--wide";
    const heading = document.createElement("h4");
    heading.textContent = "Group Registration Summary";
    const grid = document.createElement("div");
    grid.className = "booking-review__grid";
    addReviewField(grid, "Group / Company Name", bookingGroupName.value.trim());
    addReviewField(grid, "Total Members", String(members.length));
    addReviewField(grid, "Member Shifts", `${members.reduce((sum, member) => sum + member.shifts, 0)} shifts`);
    addReviewField(grid, "Volunteer Hours", `${members.reduce((sum, member) => sum + member.hours, 0)} hours`);
    summaryCard.append(heading, grid);
    bookingGroupReviewSummary.append(summaryCard);
    updateGroupReviewValidity();
  }

  bookingGroupName.addEventListener("input", updateGroupStepOneValidity);
  bookingGroupWorkbook.addEventListener("change", async () => {
    const file = bookingGroupWorkbook.files[0];
    const validationId = ++groupFileValidationId;
    groupWorkbookData = null;
    if (!file) {
      groupWorkbookValidating = false;
      setGroupUploadStatus("");
      updateGroupStepOneValidity();
      return;
    }
    if (!file.name.toLowerCase().endsWith(".xlsx")) {
      groupWorkbookValidating = false;
      setGroupUploadStatus("Upload the completed Excel template as an .xlsx file.", "error");
      updateGroupStepOneValidity();
      return;
    }
    groupWorkbookValidating = true;
    setGroupUploadStatus("Checking the workbook and member schedules…");
    updateGroupStepOneValidity();
    try {
      const workbook = await parseGroupWorkbook(file);
      if (validationId !== groupFileValidationId) return;
      groupWorkbookData = workbook;
      setGroupUploadStatus(`Workbook accepted: ${workbook.members.length} member${workbook.members.length === 1 ? "" : "s"} with completed schedules.`, "success");
      renderGroupReview();
    } catch (error) {
      if (validationId !== groupFileValidationId) return;
      groupWorkbookData = null;
      const errorMessage = error.message || "";
      const isUserFacingError = /template|filled out|incomplete|unavailable|refresh the page/i.test(errorMessage);
      setGroupUploadStatus(isUserFacingError ? errorMessage : "This file is not the official group registration template or could not be read. Download the official template and try again.", "error");
    } finally {
      if (validationId === groupFileValidationId) {
        groupWorkbookValidating = false;
        updateGroupStepOneValidity();
      }
    }
  });

  function closeBookingFlow() {
    bookingModal.classList.remove("is-open");
    bookingModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("has-event-modal");
    if (bookingReturnFocus) bookingReturnFocus.focus();
  }

  function showDiscardConfirmation() {
    if (!bookingDiscardConfirmation.hidden || !bookingScheduleAcknowledgment.hidden) return;
    discardConfirmationReturnFocus = document.activeElement;
    bookingDiscardConfirmation.hidden = false;
    bookingDiscardConfirmation.setAttribute("aria-hidden", "false");
    bookingModalDialog.classList.add("is-acknowledgment-open");
    bookingKeepRegistration.focus();
  }

  function hideDiscardConfirmation(discard) {
    bookingDiscardConfirmation.hidden = true;
    bookingDiscardConfirmation.setAttribute("aria-hidden", "true");
    bookingModalDialog.classList.remove("is-acknowledgment-open");
    if (discard) {
      closeBookingFlow();
    } else if (discardConfirmationReturnFocus?.isConnected) {
      discardConfirmationReturnFocus.focus();
    }
    discardConfirmationReturnFocus = null;
  }

  function showUnconfirmConfirmation(member) {
    unconfirmMember = member;
    document.querySelector("#bookingUnconfirmText").textContent = `Move ${member.firstName} ${member.lastName} back to pending confirmation? They will need to be confirmed again before you can continue.`;
    bookingUnconfirmConfirmation.hidden = false;
    bookingUnconfirmConfirmation.setAttribute("aria-hidden", "false");
    bookingModalDialog.classList.add("is-acknowledgment-open");
    bookingKeepMemberConfirmed.focus();
  }

  function hideUnconfirmConfirmation(returnToPending) {
    const member = unconfirmMember;
    bookingUnconfirmConfirmation.hidden = true;
    bookingUnconfirmConfirmation.setAttribute("aria-hidden", "true");
    bookingModalDialog.classList.remove("is-acknowledgment-open");
    unconfirmMember = null;
    if (returnToPending && member) {
      member.confirmed = false;
      renderGroupReview();
    }
    if (member) {
      const button = Array.from(bookingGroupMembers.querySelectorAll("[data-member-id]"))
        .find((candidate) => candidate.dataset.memberId === member.id);
      button?.focus();
    }
  }

  function resetBookingStep() {
    bookingGroupName.value = "";
    bookingGroupWorkbook.value = "";
    setGroupUploadStatus("");
    bookingGroupMembers.replaceChildren();
    bookingGroupSubmissionBody.replaceChildren();
    bookingGroupReviewSummary.replaceChildren();
    groupWorkbookData = null;
    groupWorkbookValidating = false;
    groupFileValidationId += 1;
    groupEditingMemberId = null;
    deploymentArea.value = "";
    primaryDeploymentAreaId = "";
    primaryDeploymentVenueName = "";
    primaryTaskCategory = null;
    secondaryDeploymentAreaId = "";
    secondaryDeploymentVenueName = "";
    secondaryTaskCategory = null;
    selectedShifts.clear();
    activeShiftDate = null;
    visibleShiftMonth = null;
    bookingVolunteerForm.reset();
    updateVolunteerFormValidity();
    bookingReviewSummary.replaceChildren();
    bookingScheduleAcknowledgment.hidden = true;
    bookingScheduleAcknowledgment.setAttribute("aria-hidden", "true");
    bookingDiscardConfirmation.hidden = true;
    bookingDiscardConfirmation.setAttribute("aria-hidden", "true");
    bookingUnconfirmConfirmation.hidden = true;
    bookingUnconfirmConfirmation.setAttribute("aria-hidden", "true");
    unconfirmMember = null;
    bookingModalDialog.classList.remove("is-acknowledgment-open");
    updateShiftSummary();
    document.querySelector("#bookingDeploymentHeading").textContent = "Primary Deployment Area and Venue";
    document.querySelector("#deploymentAreaLabel").textContent = "Primary Deployment Area";
    deploymentAreaTriggerText.textContent = bookingDataLoadError ? "Deployment areas unavailable" : "Choose a deployment area";
    deploymentAreaTrigger.disabled = bookingDataLoadError || bookingAreas.length === 0;
    deploymentAreaOptions.querySelectorAll('[role="option"]').forEach((option) => {
      option.removeAttribute("aria-disabled");
      option.classList.remove("is-disabled");
      option.setAttribute("aria-selected", option.dataset.placeholder === "true" ? "true" : "false");
    });
    deploymentAreaOptions.hidden = true;
    bookingModal.classList.remove("has-open-deployment-list");
    deploymentAreaTrigger.setAttribute("aria-expanded", "false");
    deploymentVenue.value = "";
    setVenueTriggerLabel("Choose a venue");
    deploymentVenueTrigger.setAttribute("aria-expanded", "false");
    deploymentVenueOptions.replaceChildren();
    deploymentVenueOptions.hidden = true;
    bookingModal.classList.remove("has-open-deployment-list");
    bookingVenueField.hidden = true;
    continueBooking.disabled = true;
    continueBooking.classList.remove("is-below-hour-target");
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
    const isGroup = activeBookingType === "group";
    bookingModal.classList.toggle("is-group-signup", isGroup);
    bookingStepper.setAttribute("aria-label", isGroup ? "Group registration steps" : "Volunteer registration steps");
    bookingGroupStepOne.hidden = !isGroup || step !== 1;
    bookingGroupStepTwo.hidden = !isGroup || step !== 2;
    bookingGroupStepThree.hidden = !isGroup || step !== 3;
    bookingStepOne.hidden = isGroup || (step !== 1 && step !== 3);
    bookingStepTwo.hidden = isGroup || (step !== 2 && step !== 4);
    bookingStepFive.hidden = isGroup || step !== 5;
    bookingStepSix.hidden = isGroup || step !== 6;
    bookingStepSeven.hidden = isGroup || step !== 7;
    const activePanel = isGroup
      ? [bookingGroupStepOne, bookingGroupStepTwo, bookingGroupStepThree][step - 1]
      : step === 1 || step === 3 ? bookingStepOne
        : step === 2 || step === 4 ? bookingStepTwo
          : step === 5 ? bookingStepFive
            : step === 6 ? bookingStepSix
              : bookingStepSeven;
    if (bookingModal.classList.contains("is-open")) {
      activePanel.classList.remove("is-entering");
      void activePanel.offsetWidth;
      activePanel.classList.add("is-entering");
    }
    bookingBack.hidden = step === 1;
    if (isGroup) {
      const groupStepNames = ["Upload Excel", "Review Members", "Review and Submit"];
      const selfStepNames = ["Primary Deployment Area and Venue", "Primary Task Category", "Secondary Deployment Area and Venue", "Secondary Task Category", "Shift/Schedule", "Volunteer Information", "Review and Submit"];
      bookingStepperItems.forEach((item) => {
        const itemStep = Number(item.dataset.step);
        item.hidden = itemStep > 3;
        item.querySelector("small").textContent = groupStepNames[itemStep - 1] || selfStepNames[itemStep - 1];
        item.classList.toggle("is-current", itemStep === step);
        item.classList.toggle("is-complete", itemStep < step);
        if (itemStep === step) item.setAttribute("aria-current", "step");
        else item.removeAttribute("aria-current");
      });
      continueBooking.textContent = step === 1 || step === 2 ? "Next" : "Submit";
      if (step === 1) updateGroupStepOneValidity();
      else if (step === 2) updateGroupReviewValidity();
      else continueBooking.disabled = false;
      return;
    }
    bookingStepperItems.forEach((item) => {
      item.hidden = false;
      item.querySelector("small").textContent = ["Primary Deployment Area and Venue", "Primary Task Category", "Secondary Deployment Area and Venue", "Secondary Task Category", "Shift/Schedule", "Volunteer Information", "Review and Submit"][Number(item.dataset.step) - 1];
    });
    bookingModal.classList.remove("is-group-signup");
    continueBooking.textContent = step === 6 ? "Review and Submit" : step === 7 ? "Submit Application" : "Continue";
    if (step === 2 || step === 4) continueBooking.disabled = !selectedTaskCategory;
    if (step === 5) {
      continueBooking.disabled = shiftScheduleLoadError || !shiftScheduleData;
      initializeShiftSchedule();
    }
    if (step !== 5) continueBooking.classList.remove("is-below-hour-target");
    if (step === 6) continueBooking.disabled = !updateVolunteerFormValidity();
    if (step === 7) continueBooking.disabled = false;
    if (step === 1 || step === 3) {
      const secondary = step === 3;
      document.querySelector("#bookingDeploymentHeading").textContent = secondary
        ? "Secondary Deployment Area and Venue"
        : "Primary Deployment Area and Venue";
      document.querySelector("#deploymentAreaLabel").textContent = secondary
        ? "Secondary Deployment Area"
        : "Primary Deployment Area";
    }
    bookingStepperItems.forEach((item) => {
      const itemStep = Number(item.dataset.step);
      item.classList.toggle("is-current", itemStep === step);
      item.classList.toggle("is-complete", itemStep < step);
      if (itemStep === step) item.setAttribute("aria-current", "step");
      else item.removeAttribute("aria-current");
    });
  }

  function addReviewField(parent, label, value) {
    const field = document.createElement("div");
    field.className = "booking-review__field";
    const name = document.createElement("span");
    name.textContent = label;
    const content = document.createElement("strong");
    content.textContent = value || "—";
    field.append(name, content);
    parent.append(field);
  }

  function addReviewCard(title, fields, className = "") {
    const card = document.createElement("section");
    card.className = `booking-review__card ${className}`.trim();
    const heading = document.createElement("h4");
    heading.textContent = title;
    const grid = document.createElement("div");
    grid.className = "booking-review__grid";
    fields.forEach(([label, value]) => addReviewField(grid, label, value));
    card.append(heading, grid);
    bookingReviewSummary.append(card);
    return card;
  }

  function renderBookingReview() {
    bookingReviewSummary.replaceChildren();
    const primaryArea = bookingAreas.find((area) => area.id === primaryDeploymentAreaId);
    const secondaryArea = bookingAreas.find((area) => area.id === secondaryDeploymentAreaId);
    addReviewCard("Primary deployment", [
      ["Area", primaryArea?.label],
      ["Venue", primaryDeploymentVenueName],
      ["Task category", primaryTaskCategory?.label],
    ]);
    addReviewCard("Secondary deployment", [
      ["Area", secondaryArea?.label],
      ["Venue", secondaryDeploymentVenueName],
      ["Task category", secondaryTaskCategory?.label],
    ]);

    const shiftsCard = document.createElement("section");
    shiftsCard.className = "booking-review__card booking-review__card--wide";
    const shiftsHeading = document.createElement("h4");
    shiftsHeading.textContent = `Selected shifts (${selectedShifts.size})`;
    const shiftsList = document.createElement("ul");
    shiftsList.className = "booking-review__shift-list";
    Array.from(selectedShifts).sort((left, right) => {
      const [leftDate, leftShiftId] = left.split("|");
      const [rightDate, rightShiftId] = right.split("|");
      if (leftDate !== rightDate) return leftDate.localeCompare(rightDate);
      const shiftOrder = (id) => shiftScheduleData?.shifts.findIndex((shift) => shift.id === id) ?? 0;
      return shiftOrder(leftShiftId) - shiftOrder(rightShiftId);
    }).forEach((selection) => {
      const [date, shiftId] = selection.split("|");
      const shift = shiftScheduleData?.shifts.find((item) => item.id === shiftId);
      const listItem = document.createElement("li");
      listItem.textContent = `${formatShiftDate(date)} — ${shift?.name || shiftId}${shift ? ` (${shift.startTime}–${shift.endTime})` : ""}`;
      shiftsList.append(listItem);
    });
    shiftsCard.append(shiftsHeading, shiftsList);
    bookingReviewSummary.append(shiftsCard);

    const details = new FormData(bookingVolunteerForm);
    addReviewCard("Volunteer information", [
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

    category.tasks.forEach((task) => {
      const taskCard = document.createElement("article");
      taskCard.className = "booking-task-card";
      const taskName = document.createElement("h4");
      taskName.textContent = task.name;
      taskCard.append(taskName);
      bookingTaskList.append(taskCard);
    });
  }

  function renderTaskCategories(area) {
    bookingCategoryGrid.replaceChildren();
    bookingTaskSection.hidden = false;
    bookingTaskHeading.textContent = "Task Category";
    bookingTaskList.replaceChildren();
    const taskPrompt = document.createElement("p");
    taskPrompt.className = "booking-task-empty";
    taskPrompt.textContent = "Click a category to see its specific volunteer tasks.";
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
        continueBooking.disabled = false;
        bookingStatus.textContent = "";
      });
      bookingCategoryGrid.append(card);
    });

    if (selectedTaskCategory) renderTaskList(selectedTaskCategory);
  }

  function getSelectedShiftCount(date) {
    return Array.from(selectedShifts).filter((selection) => !date || selection.startsWith(`${date}|`)).length;
  }

  function updateShiftSummary() {
    const selectedCount = selectedShifts.size;
    const hours = selectedCount * (shiftScheduleData?.hoursPerShift || 6);
    const requiredHours = shiftScheduleData?.requiredHours || 42;
    const remainingHours = Math.max(requiredHours - hours, 0);
    document.querySelector("#selectedShiftCount").textContent = String(selectedCount);
    document.querySelector("#selectedVolunteerHours").textContent = String(hours);
    document.querySelector("#requiredVolunteerHours").textContent = String(requiredHours);
    document.querySelector("#remainingVolunteerHours").textContent = String(remainingHours);
    const progress = document.querySelector(".booking-shift-progress");
    const percentage = Math.min(100, Math.round((hours / requiredHours) * 100));
    progress.setAttribute("aria-valuemax", String(requiredHours));
    progress.setAttribute("aria-valuenow", String(Math.min(hours, requiredHours)));
    progress.classList.toggle("is-complete", percentage === 100);
    progress.setAttribute("aria-valuetext", `${percentage}% complete`);
    document.querySelector("#bookingShiftProgress").style.width = `${percentage}%`;
    document.querySelector("#bookingShiftPercentage").textContent = `${percentage}%`;
    if (currentBookingStep === 5) continueBooking.classList.toggle("is-below-hour-target", percentage < 100);
  }

  function formatShiftDate(date) {
    return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  }

  function renderShiftCalendar() {
    if (!shiftScheduleData) return;
    bookingCalendarDays.replaceChildren();
    const [year, month] = visibleShiftMonth || shiftScheduleData.eventStart.split("-").map(Number);
    bookingCalendarMonth.textContent = new Date(year, month - 1, 1, 12).toLocaleDateString("en-US", { month: "long", year: "numeric" });
    const firstDay = new Date(year, month - 1, 1, 12).getDay();
    const daysInMonth = new Date(year, month, 0, 12).getDate();
    const eventStart = shiftScheduleData.eventStart;
    const eventEnd = shiftScheduleData.eventEnd;

    for (let cellIndex = 0; cellIndex < 42; cellIndex += 1) {
      const day = cellIndex - firstDay + 1;
      if (day < 1 || day > daysInMonth) {
        const blank = document.createElement("span");
        blank.setAttribute("aria-hidden", "true");
        bookingCalendarDays.append(blank);
        continue;
      }

      const date = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
      const dateButton = document.createElement("button");
      dateButton.type = "button";
      dateButton.className = "booking-calendar-day";
      dateButton.textContent = String(day);
      dateButton.setAttribute("aria-label", formatShiftDate(date));
      dateButton.setAttribute("aria-pressed", String(date === activeShiftDate));
      const isEventDate = date >= eventStart && date <= eventEnd;
      dateButton.classList.add(isEventDate ? "is-event-date" : "is-outside-event");
      if (date === activeShiftDate) dateButton.classList.add("is-current");
      if (getSelectedShiftCount(date) > 0) dateButton.classList.add("has-selected-shifts");
      dateButton.addEventListener("click", () => {
        activeShiftDate = date;
        renderShiftCalendar();
        renderShiftOptions();
      });
      bookingCalendarDays.append(dateButton);
    }
  }

  function renderShiftOptions() {
    bookingShiftList.replaceChildren();
    if (shiftScheduleLoadError || !shiftScheduleData) {
      const message = document.createElement("p");
      message.className = "booking-task-empty";
      message.textContent = shiftScheduleLoadError
        ? "Shift availability could not be loaded. Please refresh the page and try again."
        : "Loading shift availability…";
      bookingShiftList.append(message);
      return;
    }

    bookingShiftDateHeading.textContent = `Shifts for ${new Date(`${activeShiftDate}T12:00:00`).toLocaleDateString("en-US", { month: "long", day: "numeric" })}`;
    if (activeShiftDate < shiftScheduleData.eventStart || activeShiftDate > shiftScheduleData.eventEnd) {
      const message = document.createElement("p");
      message.className = "booking-task-empty";
      message.textContent = "No Shifts Available";
      bookingShiftList.append(message);
      return;
    }
    const selectedPerDay = getSelectedShiftCount(activeShiftDate);
    const capacities = shiftScheduleData.dates[activeShiftDate] || {};

    shiftScheduleData.shifts.forEach((shift) => {
      const key = `${activeShiftDate}|${shift.id}`;
      const selected = selectedShifts.has(key);
      const capacity = Number(capacities[shift.id] || 0);
      const isFull = capacity === 0;
      const atDailyLimit = !selected && selectedPerDay >= shiftScheduleData.maxShiftsPerDay;
      const atBookingLimit = !selected && selectedShifts.size >= maximumShiftSelections;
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
      time.textContent = `${shift.startTime} – ${shift.endTime} · ${shiftScheduleData.hoursPerShift} hours`;
      option.append(name, time);
      option.addEventListener("click", () => {
        if (selectedShifts.has(key)) selectedShifts.delete(key);
        else if (selectedShifts.size < maximumShiftSelections) selectedShifts.add(key);
        else {
          bookingStatus.textContent = `You can select a maximum of ${maximumShiftSelections} shifts.`;
          return;
        }
        updateShiftSummary();
        renderShiftCalendar();
        renderShiftOptions();
        bookingStatus.textContent = "";
      });
      bookingShiftList.append(option);
    });
  }

  function initializeShiftSchedule() {
    if (shiftScheduleLoadError || !shiftScheduleData) {
      renderShiftOptions();
      return;
    }
    if (!visibleShiftMonth) {
      const [year, month] = shiftScheduleData.eventStart.split("-").map(Number);
      visibleShiftMonth = [year, month];
    }
    if (!activeShiftDate) activeShiftDate = shiftScheduleData.eventStart;
    renderShiftCalendar();
    renderShiftOptions();
    updateShiftSummary();
  }

  function changeShiftMonth(offset) {
    if (!visibleShiftMonth) return;
    const nextMonth = new Date(visibleShiftMonth[0], visibleShiftMonth[1] - 1 + offset, 1, 12);
    const year = nextMonth.getFullYear();
    const month = nextMonth.getMonth() + 1;
    visibleShiftMonth = [year, month];
    activeShiftDate = `${year}-${String(month).padStart(2, "0")}-01`;
    renderShiftCalendar();
    renderShiftOptions();
  }

  bookingCalendarPrevious.addEventListener("click", () => changeShiftMonth(-1));
  bookingCalendarNext.addEventListener("click", () => changeShiftMonth(1));

  function setVenueListOpen(open, focusList = false) {
    if (open) {
      deploymentAreaOptions.hidden = true;
      deploymentAreaTrigger.setAttribute("aria-expanded", "false");
    }
    deploymentVenueOptions.hidden = !open;
    deploymentVenueTrigger.setAttribute("aria-expanded", String(open));
    bookingModal.classList.toggle("has-open-deployment-list", !deploymentAreaOptions.hidden || !deploymentVenueOptions.hidden);
    if (open && focusList) deploymentVenueOptions.querySelector('[role="option"]')?.focus();
  }

  function setAreaListOpen(open, focusList = false) {
    if (open) {
      deploymentVenueOptions.hidden = true;
      deploymentVenueTrigger.setAttribute("aria-expanded", "false");
    }
    deploymentAreaOptions.hidden = !open;
    deploymentAreaTrigger.setAttribute("aria-expanded", String(open));
    bookingModal.classList.toggle("has-open-deployment-list", !deploymentAreaOptions.hidden || !deploymentVenueOptions.hidden);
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
    option.dataset.areaId = area.id;
    option.addEventListener("click", () => {
      if (option.getAttribute("aria-disabled") === "true") return;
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
    activeBookingType = type === "group" ? "group" : "self";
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

  fetch("data/booking-shifts.json")
    .then((response) => {
      if (!response.ok) throw new Error("Could not load shift availability.");
      return response.json();
    })
    .then((schedule) => {
      shiftScheduleData = schedule;
      updateShiftSummary();
      if (currentBookingStep === 5) {
        continueBooking.disabled = false;
        initializeShiftSchedule();
      }
    })
    .catch(() => {
      shiftScheduleLoadError = true;
      if (currentBookingStep === 5) {
        continueBooking.disabled = true;
        renderShiftOptions();
        bookingStatus.textContent = "We could not load shift availability. Please refresh the page and try again.";
      }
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
    if (activeBookingType === "group") {
      setBookingStep(currentBookingStep - 1);
      bookingStatus.textContent = "";
      const panel = [bookingGroupStepOne, bookingGroupStepTwo, bookingGroupStepThree][currentBookingStep - 1];
      panel.querySelector("h3").focus();
      return;
    }
    if (currentBookingStep === 7) {
      setBookingStep(6);
      bookingStepSix.querySelector("h3").focus();
    } else if (currentBookingStep === 6) {
      setBookingStep(5);
    } else if (currentBookingStep === 5) {
      setBookingStep(4);
    } else if (currentBookingStep === 4) {
      selectedTaskCategory = secondaryTaskCategory;
      setBookingStep(3);
    } else if (currentBookingStep === 3) {
      selectedTaskCategory = primaryTaskCategory;
      setBookingStep(2);
      const primaryArea = bookingAreas.find((area) => area.id === primaryDeploymentAreaId);
      if (primaryArea) {
        renderTaskCategories(primaryArea);
        continueBooking.disabled = false;
      }
    } else if (currentBookingStep === 2) {
      setBookingStep(1);
      deploymentAreaOptions.querySelectorAll('[role="option"]').forEach((option) => {
        option.removeAttribute("aria-disabled");
        option.classList.remove("is-disabled");
      });
      deploymentArea.value = primaryDeploymentAreaId;
      const primaryArea = bookingAreas.find((area) => area.id === primaryDeploymentAreaId);
      if (primaryArea) {
        deploymentAreaTriggerText.textContent = primaryArea.label;
        updateVenueOptions(primaryArea);
        deploymentVenue.value = primaryDeploymentVenueName;
        setVenueTriggerLabel(primaryDeploymentVenueName);
        continueBooking.disabled = false;
      }
    }
    bookingStatus.textContent = "";
  });
  bookingCloseButton.addEventListener("click", showDiscardConfirmation);
  bookingModal.addEventListener("click", (event) => {
    if (event.target === bookingModal) showDiscardConfirmation();
  });
  bookingKeepRegistration.addEventListener("click", () => hideDiscardConfirmation(false));
  bookingConfirmDiscard.addEventListener("click", () => hideDiscardConfirmation(true));
  bookingKeepMemberConfirmed.addEventListener("click", () => hideUnconfirmConfirmation(false));
  bookingReturnMemberToPending.addEventListener("click", () => hideUnconfirmConfirmation(true));
  continueBooking.addEventListener("click", () => {
    if (activeBookingType === "group") {
      if (currentBookingStep === 1) {
        if (!groupWorkbookData || !bookingGroupName.value.trim()) return;
        setBookingStep(2);
        bookingStatus.textContent = "Review the members and schedules from the uploaded workbook.";
        bookingGroupStepTwo.querySelector("h3").focus();
        return;
      }
      if (currentBookingStep === 2) {
        if (continueBooking.disabled || !groupWorkbookData.members.length || !groupWorkbookData.members.every((member) => member.confirmed)) return;
        setBookingStep(3);
        bookingStatus.textContent = "Review the group registration before submitting.";
        bookingGroupStepThree.querySelector("h3").focus();
        return;
      }
      if (currentBookingStep === 3) {
        bookingScheduleAcknowledgment.hidden = false;
        bookingScheduleAcknowledgment.setAttribute("aria-hidden", "false");
        bookingModalDialog.classList.add("is-acknowledgment-open");
        bookingScheduleAcknowledgmentConfirm.focus();
        return;
      }
      return;
    }
    const selectedArea = bookingAreas.find((area) => area.id === deploymentArea.value);
    if (currentBookingStep === 1) {
      if (!selectedArea || !deploymentVenue.value) return;
      primaryDeploymentAreaId = deploymentArea.value;
      primaryDeploymentVenueName = deploymentVenue.value;
      selectedTaskCategory = null;
      renderTaskCategories(selectedArea);
      continueBooking.disabled = true;
      setBookingStep(2);
      bookingStatus.textContent = "Choose a task category to continue.";
      bookingCategoryGrid.querySelector("button")?.focus();
      return;
    }
    if (currentBookingStep === 2) {
      primaryTaskCategory = selectedTaskCategory;
      deploymentArea.value = "";
      deploymentAreaTriggerText.textContent = "Choose a deployment area";
      deploymentAreaOptions.querySelectorAll('[role="option"]').forEach((option) => {
        const isPrimary = option.dataset.areaId === primaryDeploymentAreaId;
        option.setAttribute("aria-disabled", String(isPrimary));
        option.classList.toggle("is-disabled", isPrimary);
        option.setAttribute("aria-selected", "false");
      });
      deploymentVenue.value = "";
      setVenueTriggerLabel("Choose a venue");
      deploymentVenueOptions.replaceChildren();
      bookingVenueField.hidden = true;
      continueBooking.disabled = true;
      setBookingStep(3);
      bookingStatus.textContent = "Choose a secondary deployment area and venue. Your primary deployment area is unavailable.";
      deploymentAreaTrigger.focus();
      return;
    }
    if (currentBookingStep === 3 && deploymentArea.value && deploymentVenue.value) {
      if (secondaryDeploymentAreaId !== deploymentArea.value) secondaryTaskCategory = null;
      secondaryDeploymentAreaId = deploymentArea.value;
      secondaryDeploymentVenueName = deploymentVenue.value;
      selectedTaskCategory = secondaryTaskCategory;
      renderTaskCategories(selectedArea);
      setBookingStep(4);
      continueBooking.disabled = !selectedTaskCategory;
      bookingStatus.textContent = "Choose a secondary task category to continue.";
      bookingCategoryGrid.querySelector("button")?.focus();
      return;
    }
    if (currentBookingStep === 4) {
      secondaryTaskCategory = selectedTaskCategory;
      setBookingStep(5);
      bookingStatus.textContent = "Select preferred dates and shifts. You need at least 42 volunteer hours to continue.";
      return;
    }
    if (currentBookingStep === 5) {
      if (!shiftScheduleData || shiftScheduleLoadError) return;
      const totalHours = selectedShifts.size * shiftScheduleData.hoursPerShift;
      if (selectedShifts.size < minimumShiftSelections || selectedShifts.size > maximumShiftSelections || totalHours < shiftScheduleData.requiredHours) {
        bookingStatus.textContent = `Please select between ${minimumShiftSelections} and ${maximumShiftSelections} shifts (${minimumShiftSelections * shiftScheduleData.hoursPerShift}–${maximumShiftSelections * shiftScheduleData.hoursPerShift} hours) before proceeding.`;
        return;
      }
      bookingStatus.textContent = "Your preferred shifts have been recorded for this booking session.";
      setBookingStep(6);
      updateVolunteerFormValidity();
      bookingStepSix.querySelector("h3").focus();
      return;
    }
    if (currentBookingStep === 6) {
      if (!bookingVolunteerForm.reportValidity()) return;
      renderBookingReview();
      setBookingStep(7);
      bookingStatus.textContent = "Review all your details before submitting your application.";
      bookingStepSeven.querySelector("h3").focus();
      return;
    }
    if (currentBookingStep === 7) {
      bookingScheduleAcknowledgment.hidden = false;
      bookingScheduleAcknowledgment.setAttribute("aria-hidden", "false");
      bookingModalDialog.classList.add("is-acknowledgment-open");
      bookingScheduleAcknowledgmentConfirm.focus();
    }
  });
  bookingScheduleAcknowledgmentConfirm.addEventListener("click", () => {
    bookingScheduleAcknowledgment.hidden = true;
    bookingScheduleAcknowledgment.setAttribute("aria-hidden", "true");
    bookingModalDialog.classList.remove("is-acknowledgment-open");
    bookingStatus.textContent = activeBookingType === "group"
      ? "Your group registration has been confirmed for this session."
      : "Your application details have been confirmed for this session.";
    continueBooking.textContent = "Submitted";
    continueBooking.disabled = true;
    closeBookingFlow();
    showRegistrationToast(activeBookingType === "group"
      ? "Your group roster is confirmed and received."
      : "Your volunteer application is confirmed and received.");
  });
  document.addEventListener("keydown", (event) => {
    if (!bookingModal.classList.contains("is-open")) return;
    if (!bookingUnconfirmConfirmation.hidden) {
      if (event.key === "Escape") {
        event.preventDefault();
        hideUnconfirmConfirmation(false);
      }
      if (event.key === "Tab") {
        event.preventDefault();
        if (event.shiftKey && document.activeElement === bookingKeepMemberConfirmed) bookingReturnMemberToPending.focus();
        else if (!event.shiftKey && document.activeElement === bookingReturnMemberToPending) bookingKeepMemberConfirmed.focus();
        else if (document.activeElement !== bookingKeepMemberConfirmed && document.activeElement !== bookingReturnMemberToPending) bookingKeepMemberConfirmed.focus();
      }
      return;
    }
    if (!bookingDiscardConfirmation.hidden) {
      if (event.key === "Escape") {
        event.preventDefault();
        hideDiscardConfirmation(false);
      }
      if (event.key === "Tab") {
        event.preventDefault();
        if (event.shiftKey && document.activeElement === bookingKeepRegistration) bookingConfirmDiscard.focus();
        else if (!event.shiftKey && document.activeElement === bookingConfirmDiscard) bookingKeepRegistration.focus();
        else if (document.activeElement !== bookingKeepRegistration && document.activeElement !== bookingConfirmDiscard) bookingKeepRegistration.focus();
      }
      return;
    }
    if (!bookingScheduleAcknowledgment.hidden) {
      if (event.key === "Escape") event.preventDefault();
      if (event.key === "Tab") {
        event.preventDefault();
        bookingScheduleAcknowledgmentConfirm.focus();
      }
      return;
    }
    if (event.key === "Escape") {
      event.preventDefault();
      showDiscardConfirmation();
    }
    if (event.key === "Tab") {
      const focusable = Array.from(bookingModal.querySelectorAll("button:not([disabled]), input:not([type=\"hidden\"]):not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex=\"-1\"])"))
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

const programsFlowmotion = document.querySelector(".programs-flowmotion__stage");

if (programsFlowmotion) {
  const flowList = programsFlowmotion.querySelector(".programs-flowmotion__list");
  const flowStatus = programsFlowmotion.querySelector(".programs-flowmotion__status");
  const flowDelay = 4500;
  const flowMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
  let flowTimer = null;
  let flowHovered = false;
  let flowFocused = false;

  function syncFlowmotionState(announce = false) {
    const items = Array.from(flowList.querySelectorAll(".programs-flowmotion__item"));

    items.forEach((item, index) => {
      const visual = item.querySelector(".programs-flowmotion__visual");
      const isActive = index === 1;
      const isPreview = index >= 2;

      if (visual) {
        visual.classList.toggle("is-active", isActive);
      }

      if (isPreview) {
        item.setAttribute("role", "button");
        item.setAttribute("tabindex", "0");
        item.removeAttribute("aria-hidden");
      } else {
        item.removeAttribute("role");
        item.setAttribute("tabindex", "-1");
        item.setAttribute("aria-hidden", isActive ? "false" : "true");
      }
    });

    if (announce && flowStatus && items[1]) {
      const title = items[1].querySelector(".programs-flowmotion__title");
      if (title) {
        flowStatus.textContent = `Showing ${title.textContent.trim()}`;
      }
    }
  }

  function stopFlowmotionAutoplay() {
    window.clearTimeout(flowTimer);
    flowTimer = null;
  }

  function scheduleFlowmotionAutoplay() {
    stopFlowmotionAutoplay();
    if (flowHovered || flowFocused || document.hidden || flowMotionQuery.matches) return;

    flowTimer = window.setTimeout(() => {
      advanceFlowmotion(1, false);
    }, flowDelay);
  }

  function advanceFlowmotion(steps = 1, announce = true) {
    const items = Array.from(flowList.querySelectorAll(".programs-flowmotion__item"));
    if (items.length < 2) return;

    const count = ((steps % items.length) + items.length) % items.length;
    const movedItems = [];
    for (let i = 0; i < count; i += 1) {
      const first = flowList.firstElementChild;
      first.classList.add("is-entering-queue");
      flowList.appendChild(first);
      movedItems.push(first);
    }

    // Force layout at the new queue position before fading the recycled card back in.
    void flowList.offsetWidth;
    window.requestAnimationFrame(() => {
      movedItems.forEach((item) => item.classList.remove("is-entering-queue"));
    });

    syncFlowmotionState(announce);
    scheduleFlowmotionAutoplay();
  }

  flowList.addEventListener("click", (event) => {
    const clickedItem = event.target.closest(".programs-flowmotion__item");
    if (!clickedItem) return;

    const items = Array.from(flowList.querySelectorAll(".programs-flowmotion__item"));
    const index = items.indexOf(clickedItem);
    if (index >= 2) {
      advanceFlowmotion(index - 1, true);
    }
  });

  flowList.addEventListener("keydown", (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    const focusedItem = event.target.closest(".programs-flowmotion__item");
    if (!focusedItem) return;

    const items = Array.from(flowList.querySelectorAll(".programs-flowmotion__item"));
    const index = items.indexOf(focusedItem);
    if (index >= 2) {
      event.preventDefault();
      advanceFlowmotion(index - 1, true);
    }
  });

  programsFlowmotion.addEventListener("mouseenter", () => {
    flowHovered = true;
    stopFlowmotionAutoplay();
  });

  programsFlowmotion.addEventListener("mouseleave", () => {
    flowHovered = false;
    scheduleFlowmotionAutoplay();
  });

  programsFlowmotion.addEventListener("focusin", () => {
    flowFocused = true;
    stopFlowmotionAutoplay();
  });

  programsFlowmotion.addEventListener("focusout", (event) => {
    if (!programsFlowmotion.contains(event.relatedTarget)) {
      flowFocused = false;
      scheduleFlowmotionAutoplay();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      stopFlowmotionAutoplay();
    } else {
      scheduleFlowmotionAutoplay();
    }
  });

  if (typeof flowMotionQuery.addEventListener === "function") {
    flowMotionQuery.addEventListener("change", () => {
      if (flowMotionQuery.matches) stopFlowmotionAutoplay();
      else scheduleFlowmotionAutoplay();
    });
  }

  syncFlowmotionState(false);
  scheduleFlowmotionAutoplay();

  const flowSection = programsFlowmotion.closest(".programs-flowmotion");
  const flowWarmGlow = flowSection?.querySelector(".programs-flowmotion__glow--warm");
  const flowCoolGlow = flowSection?.querySelector(".programs-flowmotion__glow--cool");

  if (flowSection && !flowMotionQuery.matches && typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.fromTo(
      programsFlowmotion,
      { autoAlpha: 0, y: 36 },
      {
        autoAlpha: 1,
        y: 0,
        duration: .75,
        ease: "power3.out",
        clearProps: "transform,opacity,visibility",
        scrollTrigger: {
          trigger: flowSection,
          start: "top 78%",
          once: true,
        },
        onComplete: () => {
          scheduleFlowmotionAutoplay();
        },
      },
    );

    if (flowWarmGlow) {
      gsap.to(flowWarmGlow, {
        y: 44,
        ease: "none",
        scrollTrigger: {
          trigger: flowSection,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }

    if (flowCoolGlow) {
      gsap.to(flowCoolGlow, {
        y: -44,
        ease: "none",
        scrollTrigger: {
          trigger: flowSection,
          start: "top bottom",
          end: "bottom top",
          scrub: true,
        },
      });
    }
  }
}
