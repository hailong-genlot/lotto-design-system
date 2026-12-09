(() => {
  const initialized = new WeakSet();
  const icons = new URL("../icons/", document.currentScript.src);
  const isoDate = date => date && [date.getFullYear().toString().padStart(4, "0"),
    (date.getMonth() + 1).toString().padStart(2, "0"), date.getDate().toString().padStart(2, "0")].join("-");
  const makeDate = (year, month, day) => {
    const date = new Date(0);
    date.setFullYear(year, month, day);
    date.setHours(0, 0, 0, 0);
    return date;
  };
  const shiftDay = (date, amount) => makeDate(date.getFullYear(), date.getMonth(), date.getDate() + amount);
  const shiftMonth = (date, amount) => makeDate(date.getFullYear(), date.getMonth() + amount, 1);

  function parseDate(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value ?? "")) return null;
    const [year, month, day] = value.split("-").map(Number);
    const date = makeDate(year, month - 1, day);
    return year >= 1 && isoDate(date) === value ? date : null;
  }

  function create(tag, className, attributes = {}, text = "") {
    const node = document.createElement(tag);
    if (className) node.className = className;
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
    if (text) node.textContent = text;
    return node;
  }

  function icon(name, size, className = "lt-field__icon") {
    return create("img", className, { src: new URL(`${name}.svg`, icons), width: size, height: size, alt: "" });
  }

  function notify(control) {
    control.dispatchEvent(new Event("input", { bubbles: true }));
    control.dispatchEvent(new Event("change", { bubbles: true }));
  }

  function showValue(node, text, placeholder) {
    node.textContent = text || placeholder;
    node.classList.toggle("is-empty", !text);
  }

  function resetWith(form, callback) {
    form?.addEventListener("reset", event => {
      setTimeout(() => { if (!event.defaultPrevented) callback(); }, 0);
    });
  }

  // The panel stays next to the trigger so Tab can proceed through its native controls.
  function attachPopup(field, trigger, panel, onOpen, focusPanel) {
    function close(restoreFocus = false) {
      if (panel.hidden) return;
      panel.hidden = true;
      trigger.setAttribute("aria-expanded", "false");
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
      if (restoreFocus) trigger.focus();
    }

    function dismissOutside(event) {
      if (!field.contains(event.target)) close();
    }

    function open(moveFocus = true) {
      if (trigger.disabled || !panel.hidden) return;
      onOpen();
      panel.hidden = false;
      trigger.setAttribute("aria-expanded", "true");
      if (moveFocus) {
        focusPanel();
        document.addEventListener("pointerdown", dismissOutside);
        document.addEventListener("focusin", dismissOutside);
      }
    }

    trigger.addEventListener("click", () => panel.hidden ? open() : close(true));
    field.addEventListener("keydown", event => {
      if (event.key === "Escape" && !panel.hidden) {
        event.preventDefault();
        event.stopPropagation();
        close(true);
      } else if (event.target === trigger && event.key === "ArrowDown") {
        event.preventDefault();
        if (panel.hidden) open();
        else focusPanel();
      }
    });
    return { open, close };
  }

  function initSearch(field) {
    const input = field.querySelector("input[type=search]");
    const clear = field.querySelector("[data-clear]");
    if (!input || !clear) return;
    const update = () => { clear.hidden = !input.value || input.disabled || input.readOnly; };
    clear.addEventListener("click", () => {
      if (input.disabled || input.readOnly || field.getAttribute("aria-busy") === "true") return;
      input.value = "";
      input.focus();
      notify(input);
    });
    input.addEventListener("input", update);
    resetWith(input.form, update);
    update();
  }

  function initInputTools(field) {
    const input = field.querySelector(".lt-field__input");
    const reveal = field.querySelector("[data-password-toggle]");
    if (!input) return;
    const error = field.querySelector("[data-field-error]");
    if (error) {
      const showError = visible => {
        error.hidden = !visible;
        if (visible) input.setAttribute("aria-invalid", "true");
        else input.removeAttribute("aria-invalid");
      };
      input.addEventListener("invalid", event => {
        event.preventDefault();
        showError(true);
        const firstInvalid = input.form?.querySelector(":is(input, select, textarea):invalid");
        if (!firstInvalid || firstInvalid === input) input.focus();
      });
      input.addEventListener("input", () => { if (!error.hidden) showError(!input.validity.valid); });
      resetWith(input.form, () => showError(false));
    }
    if (reveal) {
      const glyph = reveal.querySelector("img");
      const syncReveal = () => {
        const visible = input.type === "text";
        reveal.setAttribute("aria-pressed", String(visible));
        if (glyph) glyph.src = new URL(`${visible ? "eye" : "eye-off"}.svg`, icons);
      };
      reveal.addEventListener("click", () => {
        if (input.disabled) return;
        input.type = input.type === "password" ? "text" : "password";
        syncReveal();
      });
      syncReveal();
    }
    for (const tool of field.querySelectorAll("[data-step]")) {
      tool.addEventListener("click", () => {
        if (input.disabled || input.readOnly || input.step === "any") return;
        const before = input.value;
        if (tool.dataset.step === "up") input.stepUp();
        else input.stepDown();
        if (input.value !== before) notify(input);
      });
    }
  }

  function initSelect(field) {
    const source = field.querySelector("select");
    if (!source || !source.id) return;
    const label = field.querySelector(`label[for="${CSS.escape(source.id)}"]`);
    const triggerId = `${source.id}-trigger`;
    const panelId = `${source.id}-options`;
    const multiple = source.multiple;
    const placeholder = field.dataset.placeholder || "Select an option";
    const options = () => Array.from(source.options).filter(option => option.value !== "");
    const validationMessage = field.querySelector("[data-select-error]");
    let nativeError = false;
    if (label) {
      label.id ||= `${source.id}-label`;
      label.htmlFor = triggerId;
    }

    const control = create("div", "lt-field__control", field.dataset.previewState === "hover"
      ? { "data-preview-state": "hover" } : {});
    const trigger = create("button", "lt-field__trigger", {
      id: triggerId, type: "button", "aria-expanded": "false", "aria-haspopup": "listbox", "aria-controls": panelId
    });
    const value = create("span", "lt-field__value", { id: `${source.id}-value` });
    const chips = create("div", "lt-select-chips", { hidden: "" });
    const chevron = icon("chevron-down", 18, "lt-field__icon lt-field__chevron");
    const baseName = label?.textContent || source.getAttribute("aria-label") || placeholder;
    if (label) trigger.setAttribute("aria-labelledby", `${label.id} ${value.id}`);
    else trigger.setAttribute("aria-label", baseName);
    if (multiple) control.append(chips);
    trigger.append(value, chevron);
    control.append(trigger);

    const anchor = create("div", "lt-field__anchor");
    const panel = create("div", "lt-field__popup", { hidden: "" });
    const list = create("div", "lt-select-options", { id: panelId, role: "listbox", "aria-label": baseName });
    if (multiple) list.setAttribute("aria-multiselectable", "true");
    const empty = create("p", "lt-select-empty", { hidden: "", role: "status" }, field.dataset.emptyLabel || "No options found");
    let search;
    if (field.dataset.searchable !== "false") {
      const searchLabel = field.dataset.searchLabel || "Search options…";
      search = create("input", "lt-field__input", { type: "search", "aria-label": searchLabel, placeholder: searchLabel });
      const searchControl = create("div", "lt-field__control");
      searchControl.append(icon("search", 20), search);
      panel.append(searchControl);
    }
    panel.append(list, empty);
    anchor.append(control, panel);
    source.after(anchor);
    source.hidden = true;

    function rows() { return Array.from(list.querySelectorAll('button:not(:disabled)')); }

    function renderOptions() {
      const query = search?.value.trim().toLocaleLowerCase() || "";
      const visible = options().filter(option => option.label.toLocaleLowerCase().includes(query));
      list.replaceChildren(...visible.map(option => {
        const row = create("button", "lt-select-option", {
          type: "button", role: "option", tabindex: "-1", "aria-selected": String(option.selected)
        });
        row.disabled = option.matches(":disabled") || Boolean(option.closest("optgroup[disabled]"));
        const text = create("span", "lt-field__value", {}, option.label);
        const tick = icon("check", multiple ? 14 : 16);
        tick.setAttribute("data-option-mark", "");
        if (multiple) {
          const mark = create("span", "lt-choice__mark", { "aria-hidden": "true" });
          mark.append(tick);
          row.append(mark, text);
        } else row.append(text, tick);
        row.addEventListener("click", () => {
          if (multiple) option.selected = !option.selected;
          else source.value = option.value;
          const index = rows().indexOf(row);
          notify(source);
          if (multiple) rows()[index]?.focus();
          else popup.close(true);
        });
        return row;
      }));
      empty.hidden = visible.length !== 0;
    }

    function syncTrigger() {
      trigger.disabled = source.matches(":disabled");
      if (trigger.disabled) popup.close();
      for (const attr of ["aria-invalid", "aria-describedby"]) {
        const setting = source.getAttribute(attr);
        if (setting === null) trigger.removeAttribute(attr);
        else trigger.setAttribute(attr, setting);
      }
    }

    function sync() {
      const selected = options().filter(option => option.selected);
      if (nativeError && source.validity.valid) {
        nativeError = false;
        source.removeAttribute("aria-invalid");
        if (validationMessage) validationMessage.hidden = true;
      }
      syncTrigger();
      showValue(value, selected.map(option => option.label).join(", "), placeholder);
      if (!label) trigger.setAttribute("aria-label", `${baseName}: ${value.textContent}`);
      if (multiple) {
        chips.hidden = trigger.disabled || selected.length === 0;
        value.classList.toggle("lt-visually-hidden", !chips.hidden);
        chips.replaceChildren(...(chips.hidden ? [] : selected.map(option => {
          const pill = create("span", "lt-select-chip", {}, option.label);
          const remove = create("button", "lt-field__tool", { type: "button",
            "aria-label": `${field.dataset.removeLabel || "Remove"} ${option.label}` });
          remove.append(icon("close", 12));
          remove.addEventListener("click", () => {
            option.selected = false;
            notify(source);
            trigger.focus();
          });
          pill.append(remove);
          return pill;
        })));
      }
      renderOptions();
    }

    function syncChevron() {
      chevron.src = new URL(`${panel.hidden ? "chevron-down" : "chevron-up"}.svg`, icons);
    }

    const popup = attachPopup(field, trigger, panel, () => {
      if (search) search.value = "";
      sync();
    }, () => (search || rows()[0] || trigger).focus());
    new MutationObserver(syncChevron).observe(panel, { attributes: true, attributeFilter: ["hidden"] });
    new MutationObserver(records => {
      if (records.every(record => ["aria-invalid", "aria-describedby"].includes(record.attributeName))) syncTrigger();
      else sync();
    }).observe(source, { childList: true, subtree: true,
      attributes: true, attributeFilter: ["disabled", "selected", "aria-invalid", "aria-describedby"] });
    source.addEventListener("change", sync);
    resetWith(source.form, sync);
    source.addEventListener("invalid", event => {
      event.preventDefault();
      nativeError = true;
      source.setAttribute("aria-invalid", "true");
      syncTrigger();
      if (validationMessage) validationMessage.hidden = false;
      const firstInvalid = source.form?.querySelector(":is(input, select, textarea):invalid");
      if (!firstInvalid || firstInvalid === source) trigger.focus();
    });
    search?.addEventListener("input", renderOptions);
    panel.addEventListener("keydown", event => {
      if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(event.key)) return;
      if (event.target === search && !event.key.startsWith("Arrow")) return;
      const items = rows();
      const index = items.indexOf(event.target);
      if (!items.length) return;
      event.preventDefault();
      if (event.key === "Home") items[0].focus();
      else if (event.key === "End") items.at(-1).focus();
      else if (event.key === "ArrowDown") items[Math.min(index + 1, items.length - 1)].focus();
      else (items[index - 1] || search || items[0]).focus();
    });
    sync();
    if (field.dataset.previewState === "open") popup.open(false);
  }

  function initDate(field) {
    const trigger = field.querySelector("[data-date-trigger]");
    const anchor = field.querySelector(".lt-field__anchor");
    const inputs = Array.from(field.querySelectorAll("[data-date-value]"));
    if (!trigger || !anchor || !trigger.id || ![1, 2].includes(inputs.length)) return;
    const range = inputs.length === 2;
    const values = Array.from(trigger.querySelectorAll("[data-date-text]"));
    if (values.length !== inputs.length) return;
    const label = field.querySelector(`label[for="${CSS.escape(trigger.id)}"]`);
    if (label) {
      label.id ||= `${trigger.id}-label`;
      values.forEach((value, i) => { value.id ||= `${trigger.id}-date-${i}`; });
      trigger.setAttribute("aria-labelledby", [label.id, ...values.map(value => value.id)].join(" "));
    }
    const initial = inputs.map(input => input.value);
    const today = parseDate(field.dataset.today) || new Date();
    const todayISO = isoDate(today);
    const baseMonth = parseDate(`${field.dataset.month}-01`);
    const min = parseDate(field.dataset.min);
    const max = parseDate(field.dataset.max);
    const locale = field.dataset.locale || "en-GB";
    const monthFormat = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" });
    const fullDate = new Intl.DateTimeFormat(locale, { dateStyle: "full" });
    const weekday = new Intl.DateTimeFormat(locale, { weekday: "short" });
    const panel = create("div", "lt-field__popup lt-calendar", { id: `${trigger.id}-calendar`, hidden: "",
      role: "dialog", "aria-label": field.dataset.calendarLabel || "Calendar" });
    trigger.setAttribute("aria-haspopup", "dialog");
    trigger.setAttribute("aria-controls", panel.id);
    trigger.setAttribute("aria-expanded", "false");

    const nav = create("div", "lt-calendar__navigation");
    const title = create("span", "lt-calendar__month", { "aria-live": "polite" });
    const dayNames = create("div", "lt-calendar__weekdays", { "aria-hidden": "true" });
    const grid = create("div", "lt-calendar__days", { role: "group", "aria-label": field.dataset.daysLabel || "Days" });
    const actions = create("div", "lt-calendar__actions");
    const navButton = (name, glyph) => {
      const button = create("button", "lt-button lt-button--icon lt-button--plain lt-button--large",
        { type: "button", "aria-label": name });
      button.append(icon(glyph, 20, "lt-button__icon"));
      return button;
    };
    const previous = navButton(field.dataset.previousLabel || "Previous month", "chevron-left");
    const next = navButton(field.dataset.nextLabel || "Next month", "chevron-right");
    const actionButton = (type, name) => {
      const button = create("button", `lt-button lt-button--${type}`, { type: "button" });
      button.append(create("span", "lt-button__label", {}, name));
      return button;
    };
    const cancel = actionButton("text", field.dataset.cancelLabel || "Cancel");
    const apply = actionButton("solid", field.dataset.applyLabel || "Apply");
    nav.append(previous, title, next);
    for (let day = 0; day < 7; day++) {
      const sample = makeDate(2026, 10, 1 + day);
      dayNames.append(create("span", "", {}, weekday.format(sample).replace(/\.$/, "").slice(0, 2)));
    }
    actions.append(cancel, apply);
    panel.append(nav, dayNames, grid, actions);
    anchor.append(panel);

    let draft = [];
    let month = shiftMonth(today, 0);
    let active = todayISO;
    const permitted = date => date.getFullYear() >= 1 && date.getFullYear() <= 9999 &&
      (!min || date >= min) && (!max || date <= max);

    function sync() {
      for (const [i, input] of inputs.entries()) {
        const date = parseDate(input.value);
        const text = date ? isoDate(date).split("-").reverse().join(" / ") : "";
        showValue(values[i], text, values[i].dataset.placeholder || "DD / MM / YYYY");
      }
    }

    function choose(date) {
      const value = isoDate(date);
      draft = range && draft.length === 1 ? [draft[0], value].sort() : [value];
      active = value;
      render();
      grid.querySelector('[tabindex="0"]')?.focus();
    }

    function render() {
      title.textContent = monthFormat.format(month);
      const first = shiftDay(month, -month.getDay());
      const days = makeDate(month.getFullYear(), month.getMonth() + 1, 0).getDate();
      const count = Math.ceil((month.getDay() + days) / 7) * 7;
      const cells = [];
      for (let offset = 0; offset < count; offset++) {
        const date = shiftDay(first, offset);
        const iso = isoDate(date);
        const disabled = date.getMonth() !== month.getMonth() || !permitted(date);
        const middle = range && draft.length === 2 && iso > draft[0] && iso < draft[1];
        const state = draft.includes(iso) ? "selected" : middle ? "middle" : iso === todayISO ? "today" : "default";
        const cell = create("button", "lt-calendar__day", { type: "button", tabindex: "-1",
          "aria-label": fullDate.format(date), "aria-pressed": String(!disabled && (state === "selected" || middle)),
          "data-date": iso, "data-state": disabled ? "disabled" : state }, String(date.getDate()));
        if (iso === todayISO) cell.setAttribute("aria-current", "date");
        cell.disabled = disabled;
        cell.addEventListener("click", () => choose(date));
        cells.push(cell);
      }
      const current = cells.find(cell => cell.dataset.date === active && !cell.disabled) || cells.find(cell => !cell.disabled);
      if (current) {
        active = current.dataset.date;
        current.tabIndex = 0;
      }
      grid.replaceChildren(...cells);
      apply.disabled = draft.length !== inputs.length;
      previous.disabled = month.getFullYear() === 1 && month.getMonth() === 0;
      next.disabled = month.getFullYear() === 9999 && month.getMonth() === 11;
    }

    const focusDate = () => (grid.querySelector('[tabindex="0"]') || cancel).focus();
    const popup = attachPopup(field, trigger, panel, () => {
      draft = inputs.map(input => parseDate(input.value)).filter(date => date && permitted(date)).map(isoDate).sort();
      if (field.dataset.previewState === "open" && draft.length === 0) {
        draft = [field.dataset.previewStart, field.dataset.previewEnd].filter(value => parseDate(value)).slice(0, inputs.length).sort();
      }
      const start = parseDate(draft[0]) || baseMonth || today;
      month = shiftMonth(start, 0);
      active = isoDate(start);
      render();
    }, focusDate);

    previous.addEventListener("click", () => { month = shiftMonth(month, -1); render(); });
    next.addEventListener("click", () => { month = shiftMonth(month, 1); render(); });
    cancel.addEventListener("click", () => popup.close(true));
    apply.addEventListener("click", () => {
      if (draft.length !== inputs.length) return;
      const changed = inputs.filter((input, i) => input.value !== draft[i]);
      inputs.forEach((input, i) => { input.value = draft[i]; });
      sync();
      popup.close(true);
      changed.forEach(notify);
    });
    grid.addEventListener("keydown", event => {
      const date = parseDate(event.target.dataset.date);
      if (!date) return;
      const offset = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7,
        Home: -date.getDay(), End: 6 - date.getDay() }[event.key];
      const page = event.key === "PageUp" ? -1 : event.key === "PageDown" ? 1 : 0;
      if (offset === undefined && !page) return;
      event.preventDefault();
      const first = shiftMonth(date, page);
      const endOfMonth = makeDate(first.getFullYear(), first.getMonth() + 1, 0).getDate();
      const destination = page ? shiftDay(first, Math.min(date.getDate(), endOfMonth) - 1) : shiftDay(date, offset);
      if (!permitted(destination)) return;
      month = shiftMonth(destination, 0);
      active = isoDate(destination);
      render();
      focusDate();
    });
    for (const input of inputs) input.addEventListener("change", sync);
    resetWith(inputs[0].form, () => {
      inputs.forEach((input, i) => { input.value = initial[i]; });
      popup.close();
      sync();
    });
    sync();
    if (field.dataset.previewState === "open") popup.open(false);
  }

  function init(root = document) {
    for (const [selector, setup] of [
      ["[data-lt-input]", initInputTools], ["[data-lt-search]", initSearch],
      ["[data-lt-select]", initSelect], ["[data-lt-date]", initDate],
      ["input[type=checkbox][data-indeterminate]", input => {
        input.indeterminate = true;
        resetWith(input.form, () => { input.indeterminate = true; });
      }]
    ]) {
      const elements = root.matches?.(selector) ? [root, ...root.querySelectorAll(selector)] : root.querySelectorAll(selector);
      for (const element of elements) {
        if (initialized.has(element)) continue;
        setup(element);
        initialized.add(element);
      }
    }
  }

  window.ltForms = { init };
  init();
})();
