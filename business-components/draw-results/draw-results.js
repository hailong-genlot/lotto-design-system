(() => {
  const detailViews = new WeakMap();
  const historyViews = new WeakMap();
  const summaryViews = new WeakMap();
  const language = { timeZone: "UTC" };
  const shortDate = new Intl.DateTimeFormat("en-GB", { ...language, weekday: "short", day: "numeric", month: "short", year: "numeric" });
  const longDate = new Intl.DateTimeFormat("en-GB", { ...language, dateStyle: "full" });
  const monthName = new Intl.DateTimeFormat("en-GB", { ...language, month: "long", year: "numeric" });
  const summaryDate = new Intl.DateTimeFormat("en-GB", { ...language, day: "numeric", month: "short", year: "numeric" });

  function ordered(records) {
    return [...records].sort((a, b) => b.date.localeCompare(a.date));
  }

  function setDate(element, isoDate, formatter) {
    element.dateTime = isoDate;
    element.textContent = formatter.format(new Date(isoDate));
  }

  function setNumbers(list, numbers) {
    list.replaceChildren(...numbers.map(value => {
      const ball = document.createElement("li");
      ball.className = "lt-number-ball";
      ball.dataset.state = "drawn";
      ball.textContent = String(value);
      return ball;
    }));
  }

  function setLink(link, destination) {
    if (destination) {
      link.href = destination;
      link.removeAttribute("aria-disabled");
      link.removeAttribute("role");
    } else {
      link.removeAttribute("href");
      link.setAttribute("aria-disabled", "true");
      link.setAttribute("role", "link");
    }
  }

  function detailController(root) {
    const previous = root.querySelector("[data-draw-previous]");
    const next = root.querySelector("[data-draw-next]");
    const picker = root.querySelector("[data-date-value]");
    const date = root.querySelector("[data-draw-date]");
    const drawNumber = root.querySelector("[data-draw-number]");
    const numbers = root.querySelector("[data-draw-numbers]");
    const status = root.querySelector("[data-draw-status]");
    let draws = [];
    let position = 0;

    function show(index) {
      const record = draws[index];
      if (!record) return;
      position = index;
      picker.value = record.date;
      setDate(date, record.date, shortDate);
      drawNumber.textContent = `Draw ${record.id}`;
      setNumbers(numbers, record.numbers);
      previous.disabled = index >= draws.length - 1;
      next.disabled = index === 0;
      if (status) status.textContent = "";
    }

    function move(step, button) {
      show(position + step);
      if (button.disabled && document.activeElement === button) {
        root.querySelector("[data-date-trigger]").focus();
      }
    }

    previous.addEventListener("click", () => move(1, previous));
    next.addEventListener("click", () => move(-1, next));

    picker.addEventListener("change", () => {
      const target = draws.findIndex(record => record.date === picker.value);
      if (target >= 0) show(target);
      else if (draws[position]) {
        picker.value = draws[position].date;
        if (status) status.textContent = status.dataset.emptyText ?? "No draw on that date.";
      }
    });

    return (records, initialDate) => {
      const selected = initialDate ?? draws[position]?.date;
      draws = ordered(records);
      if (!draws.length) {
        picker.value = "";
        date.dateTime = "";
        date.textContent = "";
        drawNumber.textContent = "";
        setNumbers(numbers, []);
        previous.disabled = true;
        next.disabled = true;
        if (status) status.textContent = status.dataset.emptyText ?? "No draw available.";
        return;
      }
      show(Math.max(0, draws.findIndex(record => record.date === selected)));
    };
  }

  function createHistoryCard(template, record) {
    const row = template.content.firstElementChild.cloneNode(true);
    row.dataset.game = record.game;
    row.querySelector("[data-history-game]").textContent = record.name;
    setDate(row.querySelector("time"), record.date, longDate);
    setNumbers(row.querySelector(".lt-history-card__numbers"), record.numbers);

    const crest = row.querySelector("[data-loto-crest]");
    const logo = row.querySelector("[data-history-logo]");
    if (crest) crest.hidden = record.game !== "loto" || Boolean(record.logo);
    if (logo && record.logo) {
      logo.src = record.logo;
      logo.hidden = false;
    }
    return row;
  }

  function historyController(root) {
    const list = root.querySelector("[data-history-list]");
    const rowTemplate = root.querySelector("template[data-history-row]");
    const paginationTemplate = root.querySelector("template[data-history-pagination]");
    const pagination = root.querySelector("[data-history-pager]");
    const dates = [...root.querySelectorAll("[data-date-value]")];
    const clear = root.querySelector("[data-history-clear]");
    const empty = root.querySelector("[data-history-empty]");
    const configured = Number(root.dataset.pageSize);
    const pageSize = Number.isSafeInteger(configured) && configured > 0 ? configured : 5;
    let draws = [];
    let matches = [];

    function showPage(page) {
      const months = new Map();
      for (const record of matches.slice((page - 1) * pageSize, page * pageSize)) {
        const key = record.date.slice(0, 7);
        if (!months.has(key)) {
          const month = document.createElement("section");
          const heading = document.createElement("h3");
          const cards = document.createElement("div");
          month.className = "lt-draw-history__month";
          heading.textContent = monthName.format(new Date(record.date));
          cards.className = "lt-draw-history__cards";
          month.append(heading, cards);
          months.set(key, { month, cards });
        }
        months.get(key).cards.append(createHistoryCard(rowTemplate, record));
      }
      list.replaceChildren(...[...months.values()].map(({ month }) => month));
    }

    function applyFilters() {
      const game = root.querySelector("[data-history-filter]:checked")?.value ?? "";
      const [start, end] = dates.map(input => input.value);
      matches = draws.filter(record => (!game || record.game === game) &&
        (!start || record.date >= start) && (!end || record.date <= end));

      const pager = paginationTemplate.content.firstElementChild.cloneNode(true);
      pager.dataset.total = String(matches.length);
      pager.dataset.pageSize = String(pageSize);
      pagination.replaceChildren(pager);
      pagination.hidden = !matches.length;
      window.ltNavigation.init(pager);
      if (clear) clear.hidden = !start && !end;
      if (empty) empty.hidden = Boolean(matches.length);
      showPage(1);
    }

    root.addEventListener("change", event => {
      if (event.target.matches("[data-history-filter], [data-date-value]")) applyFilters();
    });
    pagination.addEventListener("lt:page-change", event => {
      if (!event.defaultPrevented) showPage(event.detail.page);
    });
    clear?.addEventListener("click", () => {
      dates.forEach(input => { input.value = ""; });
      applyFilters();
      root.querySelector("[data-date-trigger]").focus();
    });

    return records => { draws = ordered(records); applyFilters(); };
  }

  function summaryController(root) {
    const choices = [...root.querySelectorAll("[data-summary-choice]")];
    const date = root.querySelector("[data-summary-date]");
    const drawDate = root.querySelector("[data-summary-record-date]");
    const number = root.querySelector("[data-summary-id]");
    const logo = root.querySelector("[data-summary-logo]");
    const numbers = root.querySelector("[data-summary-numbers]");
    const check = root.querySelector("[data-summary-check]");
    const details = root.querySelector("[data-summary-details]");
    let records = {};

    function show(choice) {
      const record = records[choice?.value];
      if (!record) {
        date.removeAttribute("datetime");
        drawDate.removeAttribute("datetime");
        date.textContent = "";
        drawDate.textContent = "";
        number.textContent = "";
        logo.hidden = true;
        setNumbers(numbers, []);
        setLink(check, "");
        setLink(details, "");
        return;
      }

      setDate(date, record.date, summaryDate);
      setDate(drawDate, record.date, summaryDate);
      number.textContent = `Draw No. ${record.id}`;
      logo.hidden = !record.logo;
      if (record.logo) {
        logo.src = record.logo;
        logo.alt = record.name;
      }
      setNumbers(numbers, record.numbers);
      setLink(check, record.checkHref);
      setLink(details, record.detailsHref);
    }

    root.addEventListener("change", event => {
      if (choices.includes(event.target) && event.target.checked) show(event.target);
    });

    return data => {
      records = data;
      for (const choice of choices) choice.disabled = !Object.hasOwn(data, choice.value);
      const current = choices.find(choice => choice.checked && !choice.disabled) ?? choices.find(choice => !choice.disabled);
      if (current) current.checked = true;
      show(current);
    };
  }

  function setView(views, controller, root, value, initial) {
    if (!views.has(root)) views.set(root, controller(root));
    views.get(root)(value, initial);
  }

  window.ltDrawResults = {
    setDetail(root, records, initialDate) { setView(detailViews, detailController, root, records, initialDate); },
    setHistory(root, records) { setView(historyViews, historyController, root, records); },
    setSummary(root, records) { setView(summaryViews, summaryController, root, records); },
    createHistoryCard
  };
})();
