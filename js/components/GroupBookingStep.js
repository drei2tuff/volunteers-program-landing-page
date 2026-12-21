import { Component } from "../core/Component.js";

export class GroupBookingStep extends Component {
  constructor(flow, root) {
    super(root);
    this.flow = flow;
    this.groupWorkbookData = null;
    this.groupWorkbookValidating = false;
    this.groupFileValidationId = 0;
    this.groupEditingMemberId = null;
    this.uploadStatus = null;
    this.membersIntro = null;
    this.membersContainer = null;
    this.submissionBody = null;
    this.reviewSummary = null;
    this.groupNameInput = null;
    this.workbookInput = null;
  }

  mount() {
    this.groupNameInput = this.root.querySelector("#bookingGroupName");
    this.workbookInput = this.root.querySelector("#bookingGroupWorkbook");
    this.uploadStatus = this.root.querySelector("#bookingGroupUploadStatus");
    this.membersIntro = this.root.querySelector("#bookingGroupMembersIntro");
    this.membersContainer = this.root.querySelector("#bookingGroupMembers");
    this.submissionBody = this.root.querySelector("#bookingGroupSubmissionBody");
    this.reviewSummary = this.root.querySelector("#bookingGroupReviewSummary");

    if (this.groupNameInput) this._on(this.groupNameInput, "input", () => this.updateGroupStepOneValidity());
    if (this.workbookInput) this._on(this.workbookInput, "change", () => this._onWorkbookChange());
  }

  resetGroup() {
    this.groupNameInput.value = "";
    this.workbookInput.value = "";
    this.setGroupUploadStatus("");
    this.membersContainer.replaceChildren();
    this.submissionBody.replaceChildren();
    this.reviewSummary.replaceChildren();
    this.groupWorkbookData = null;
    this.groupWorkbookValidating = false;
    this.groupFileValidationId += 1;
    this.groupEditingMemberId = null;
  }

  updateGroupStepOneValidity() {
    this.flow.continueBooking.disabled = !this.groupNameInput.value.trim() || !this.groupWorkbookData || this.groupWorkbookValidating;
  }

  updateGroupReviewValidity() {
    if (this.flow.activeBookingType !== "group" || this.flow.currentBookingStep !== 2) return;
    this.flow.continueBooking.disabled = !this.groupWorkbookData?.members.length
      || this.groupEditingMemberId !== null
      || !this.groupWorkbookData.members.every((member) => member.confirmed);
  }

  setGroupUploadStatus(message, state = "") {
    this.uploadStatus.textContent = message;
    this.uploadStatus.classList.toggle("is-error", state === "error");
    this.uploadStatus.classList.toggle("is-success", state === "success");
  }

  canProceedStepOne() {
    return Boolean(this.groupWorkbookData && this.groupNameInput.value.trim());
  }

  continueStepOne() {
    this.flow.setBookingStep(2);
    this.flow.status.textContent = "Review the members and schedules from the uploaded workbook.";
    this.root.querySelector("#bookingGroupStepTwo h3").focus();
  }

  canProceedStepTwo() {
    return this.groupWorkbookData?.members.length
      && this.groupWorkbookData.members.every((member) => member.confirmed);
  }

  continueStepTwo() {
    this.flow.setBookingStep(3);
    this.flow.status.textContent = "Review the group registration before submitting.";
    this.root.querySelector("#bookingGroupStepThree h3").focus();
  }

  _onWorkbookChange() {
    const file = this.workbookInput.files[0];
    const validationId = ++this.groupFileValidationId;
    this.groupWorkbookData = null;
    if (!file) {
      this.groupWorkbookValidating = false;
      this.setGroupUploadStatus("");
      this.updateGroupStepOneValidity();
      return;
    }
    if (!file.name.toLowerCase().endsWith(".xlsx")) {
      this.groupWorkbookValidating = false;
      this.setGroupUploadStatus("Upload the completed Excel template as an .xlsx file.", "error");
      this.updateGroupStepOneValidity();
      return;
    }
    this.groupWorkbookValidating = true;
    this.setGroupUploadStatus("Checking the workbook and member schedules…");
    this.updateGroupStepOneValidity();
    this.parseGroupWorkbook(file)
      .then((workbook) => {
        if (validationId !== this.groupFileValidationId) return;
        this.groupWorkbookData = workbook;
        this.setGroupUploadStatus(`Workbook accepted: ${workbook.members.length} member${workbook.members.length === 1 ? "" : "s"} with completed schedules.`, "success");
        this.renderGroupReview();
      })
      .catch((error) => {
        if (validationId !== this.groupFileValidationId) return;
        this.groupWorkbookData = null;
        const errorMessage = error.message || "";
        const isUserFacingError = /template|filled out|incomplete|unavailable|refresh the page/i.test(errorMessage);
        this.setGroupUploadStatus(isUserFacingError ? errorMessage : "This file is not the official group registration template or could not be read. Download the official template and try again.", "error");
      })
      .finally(() => {
        if (validationId === this.groupFileValidationId) {
          this.groupWorkbookValidating = false;
          this.updateGroupStepOneValidity();
        }
      });
  }

  parseGroupWorkbook(file) {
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

  createGroupField(label, value) {
    const field = document.createElement("div");
    field.className = "booking-group-member__field";
    const key = document.createElement("dt");
    key.textContent = label;
    const content = document.createElement("dd");
    content.textContent = value || "—";
    field.append(key, content);
    return field;
  }

  formatGroupShiftDate(date) {
    return new Date(`${date}T12:00:00`).toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });
  }

  renderGroupMemberEditor(card, member) {
    const minimumShiftSelections = 7;
    const maximumShiftSelections = 10;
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
    const deploymentCombos = this.groupWorkbookData.options.deploymentCombos;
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
    this.groupWorkbookData.options.shiftOptions.forEach(({ date, shifts }) => {
      const dateRow = document.createElement("div");
      dateRow.className = "booking-group-editor__date";
      const dateLabel = document.createElement("strong");
      dateLabel.textContent = this.formatGroupShiftDate(date);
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
      this.groupEditingMemberId = null;
      this.renderGroupReview();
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
      this.groupEditingMemberId = null;
      this.renderGroupReview();
    });
    card.append(form);
  }

  renderGroupReview() {
    this.membersContainer.replaceChildren();
    this.submissionBody.replaceChildren();
    const members = this.groupWorkbookData.members;
    const confirmedCount = members.filter((member) => member.confirmed).length;
    this.membersIntro.textContent = `${members.length} ${members.length === 1 ? "member" : "members"} in ${this.groupNameInput.value.trim()} · ${confirmedCount} of ${members.length} confirmed. Review each member and confirm their details to continue.`;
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
      this.submissionBody.append(summaryRow);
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
      if (this.groupEditingMemberId === member.id) {
        this.renderGroupMemberEditor(card, member);
      } else {
        const details = document.createElement("dl");
        details.className = "booking-group-member__details";
        [
          ["Full Name", `${member.firstName} ${member.lastName}`],
          ["Email", member.email],
          ["Deployment Area", member.deployment],
          ["Venue", member.venue],
          ["Task Category", member.category],
        ].forEach(([label, value]) => details.append(this.createGroupField(label, value)));
        const scheduleField = document.createElement("div");
        scheduleField.className = "booking-group-member__schedule";
        const scheduleLabel = document.createElement("dt");
        scheduleLabel.textContent = "Shift / Schedules";
        const scheduleList = document.createElement("dd");
        member.schedule.forEach(({ date, shift }) => {
          const line = document.createElement("span");
          line.textContent = `${this.formatGroupShiftDate(date)} — ${shift}`;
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
            this.flow.showUnconfirmConfirmation(member);
          } else {
            member.confirmed = true;
            this.renderGroupReview();
          }
        });
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "button booking-group-member__secondary";
        editButton.textContent = "Edit";
        editButton.addEventListener("click", () => {
          this.groupEditingMemberId = member.id;
          this.renderGroupReview();
        });
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "button booking-group-member__delete";
        deleteButton.textContent = "Delete";
        deleteButton.addEventListener("click", () => {
          this.groupWorkbookData.members.splice(index, 1);
          this.groupEditingMemberId = null;
          this.renderGroupReview();
        });
        actions.append(deleteButton, editButton, confirmButton);
        card.append(actions);
      }
      this.membersContainer.append(card);
    });
    this.reviewSummary.replaceChildren();
    const summaryCard = document.createElement("section");
    summaryCard.className = "booking-review__card booking-review__card--wide";
    const heading = document.createElement("h4");
    heading.textContent = "Group Registration Summary";
    const grid = document.createElement("div");
    grid.className = "booking-review__grid";
    this._addReviewField(grid, "Group / Company Name", this.groupNameInput.value.trim());
    this._addReviewField(grid, "Total Members", String(members.length));
    this._addReviewField(grid, "Member Shifts", `${members.reduce((sum, member) => sum + member.shifts, 0)} shifts`);
    this._addReviewField(grid, "Volunteer Hours", `${members.reduce((sum, member) => sum + member.hours, 0)} hours`);
    summaryCard.append(heading, grid);
    this.reviewSummary.append(summaryCard);
    this.updateGroupReviewValidity();
  }

  _addReviewField(parent, label, value) {
    const field = document.createElement("div");
    field.className = "booking-review__field";
    const name = document.createElement("span");
    name.textContent = label;
    const content = document.createElement("strong");
    content.textContent = value || "—";
    field.append(name, content);
    parent.append(field);
  }
}
