(() => {
  const settings = new WeakMap();
  const panels = new WeakMap();

  function initSettings(root) {
    if (settings.has(root)) return settings.get(root);

    const input = root.querySelector("[data-play-draws]");
    const plus = root.querySelector("[data-play-plus]");
    const modes = [...root.querySelectorAll("[data-play-mode]")];
    const presets = [...root.querySelectorAll("[data-play-preset]")];
    const error = root.querySelector("[data-play-error]");

    function read() {
      const draws = input.valueAsNumber;
      if (!input.validity.valid || !Number.isSafeInteger(draws) || draws < 1) return null;
      return { mode: modes.find(mode => mode.checked)?.value, plus: plus.checked, draws };
    }

    function sync() {
      const configuration = read();
      input.setAttribute("aria-invalid", String(!configuration));
      error.hidden = Boolean(configuration);
      for (const preset of presets) {
        const selected = configuration?.draws === Number(preset.dataset.playPreset);
        preset.setAttribute("aria-pressed", String(selected));
        preset.classList.toggle("lt-button--solid", selected);
        preset.classList.toggle("lt-button--outline", !selected);
      }
    }

    function write(configuration) {
      const chosen = modes.find(mode => mode.value === configuration.mode);
      if (chosen) chosen.checked = true;
      plus.checked = configuration.plus;
      input.value = configuration.draws;
      sync();
    }

    const announce = () => root.dispatchEvent(new CustomEvent("lt:play-settings-change", {
      bubbles: true, detail: read()
    }));
    input.addEventListener("input", () => { sync(); announce(); });
    for (const control of [plus, ...modes]) control.addEventListener("change", announce);
    root.addEventListener("click", event => {
      const preset = event.target.closest("[data-play-preset]");
      if (!presets.includes(preset)) return;
      input.value = preset.dataset.playPreset;
      input.dispatchEvent(new Event("input", { bubbles: true }));
    });

    sync();
    const controller = { read, write };
    settings.set(root, controller);
    return controller;
  }

  function snapshot(line) {
    return { ...line, numbers: [...line.numbers] };
  }

  function initPanel(root, options) {
    if (panels.has(root)) return;
    const area = root.querySelector("[data-lt-number-picker]");
    const counter = root.querySelector("[data-pick-count]");
    const output = root.querySelector("[data-pick-message]");
    const rowTemplate = root.querySelector("template[data-pick-row]");
    const rows = root.querySelector("[data-pick-lines]");
    const empty = root.querySelector("[data-pick-empty]");
    const add = root.querySelector('[data-pick-action="add"]');
    const clearAll = root.querySelector('[data-pick-action="clear-all"]');
    const mode = initSettings(root.querySelector("[data-lt-play-settings]"));
    const available = [...new Set(options.numbers.map(String))];
    const limit = options.selectionSize;
    if (!Number.isSafeInteger(limit) || limit < 1 || limit > available.length) {
      throw new RangeError("selectionSize must fit the number range");
    }

    const lines = (options.lines ?? []).map(snapshot);
    let editing = null;
    let highlighted = options.activeLine ?? null;
    const balls = available.map(number => {
      const ball = document.createElement("button");
      ball.type = "button";
      ball.className = "lt-number-ball";
      ball.dataset.number = number;
      ball.textContent = number;
      return ball;
    });
    area.replaceChildren(...balls);

    function selection() {
      return balls.filter(ball => ball.getAttribute("aria-pressed") === "true").map(ball => ball.dataset.number);
    }

    function renderCounter() {
      counter.textContent = `${selection().length} / ${limit} selected`;
    }

    function select(numbers) {
      const chosen = new Set(numbers.map(String));
      for (const ball of balls) ball.setAttribute("aria-pressed", String(chosen.has(ball.dataset.number)));
      renderCounter();
    }

    function message(value = "") {
      if (output) output.textContent = value;
    }

    function renderLines() {
      rows.replaceChildren(...lines.map((record, index) => {
        const row = rowTemplate.content.firstElementChild.cloneNode(true);
        row.dataset.pickLine = String(index);
        row.toggleAttribute("data-active", index === highlighted);
        row.querySelector("[data-line-title]").textContent = `Line ${index + 1}`;
        row.querySelector("[data-line-game]").textContent = record.plus ? "Loto + Loto Plus" : "Loto";
        row.querySelector("[data-line-price]").textContent = record.price;
        row.querySelector("[data-line-numbers]").replaceChildren(...record.numbers.map(number => {
          const ball = document.createElement("li");
          ball.className = "lt-number-ball lt-number-ball--compact";
          ball.dataset.state = "drawn";
          ball.textContent = String(number).padStart(2, "0");
          return ball;
        }));
        for (const button of row.querySelectorAll("[data-line-action]")) {
          const label = button.querySelector(".lt-button__label").textContent;
          button.setAttribute("aria-label", `${label} line ${index + 1}`);
        }
        return row;
      }));
      empty.hidden = Boolean(lines.length);
      clearAll.disabled = !lines.length;
      add.querySelector(".lt-button__label").textContent = editing === null ? "Add line" : "Update line";
    }

    function changed() {
      root.dispatchEvent(new CustomEvent("lt:pick-lines-change", { bubbles: true, detail: lines.map(snapshot) }));
    }

    function draft() {
      const numbers = selection();
      if (numbers.length !== limit) { message(`Select ${limit} numbers first.`); return null; }
      const configuration = mode.read();
      if (!configuration) {
        message("Enter a valid number of draws.");
        root.querySelector("[data-play-draws]").focus();
        return null;
      }
      return { numbers, ...configuration };
    }

    function resetDraft() {
      editing = null;
      highlighted = null;
      select([]);
    }

    function openEdit(index) {
      const record = lines[index];
      editing = index;
      highlighted = index;
      select(record.numbers);
      mode.write(record);
      renderLines();
      balls.find(ball => ball.getAttribute("aria-pressed") === "true")?.focus();
      message(`Editing line ${index + 1}.`);
    }

    function clearLine(index) {
      lines.splice(index, 1);
      if (editing === index) resetDraft();
      else if (editing > index) editing--;
      if (highlighted === index) highlighted = null;
      else if (highlighted > index) highlighted--;
      renderLines();
      (rows.querySelector(`[data-pick-line="${Math.min(index, lines.length - 1)}"] [data-line-action="clear"]`) || add).focus();
      changed();
    }

    const actions = {
      clear() {
        resetDraft();
        renderLines();
        message();
      },
      "clear-all"() {
        lines.length = 0;
        editing = null;
        highlighted = null;
        renderLines();
        add.focus();
        message();
        changed();
      },
      quick() {
        const bag = [...available];
        for (let i = 0; i < limit; i++) {
          const other = i + Math.floor(Math.random() * (bag.length - i));
          [bag[i], bag[other]] = [bag[other], bag[i]];
        }
        select(bag.slice(0, limit));
        message();
      },
      add() {
        const record = draft();
        if (!record) return;
        record.price = options.priceFor(snapshot(record));
        if (editing === null) lines.push(record);
        else lines[editing] = record;
        resetDraft();
        renderLines();
        message();
        changed();
      },
      save() {
        const record = draft();
        if (record) root.dispatchEvent(new CustomEvent("lt:pick-save", { bubbles: true, detail: snapshot(record) }));
      }
    };

    root.addEventListener("lt:number-change", event => {
      if (event.target !== area) return;
      if (event.detail.values.length > limit) {
        event.preventDefault();
        message(`You can select up to ${limit} numbers.`);
        return;
      }
      queueMicrotask(() => { renderCounter(); message(); });
    });

    root.addEventListener("click", event => {
      const button = event.target.closest("[data-pick-action], [data-line-action]");
      if (!button || button.closest("[data-lt-pick-panel]") !== root || button.disabled) return;
      if (button.hasAttribute("data-pick-action")) actions[button.dataset.pickAction]?.();
      else {
        const index = Number(button.closest("[data-pick-line]").dataset.pickLine);
        if (button.dataset.lineAction === "edit") openEdit(index);
        else clearLine(index);
      }
    });

    panels.set(root, () => lines.map(snapshot));
    select(options.selection ?? []);
    renderLines();
  }

  window.ltNumberPicker = {
    init: initPanel,
    initSettings,
    getLines(root) { return panels.get(root)?.() ?? []; }
  };
})();
