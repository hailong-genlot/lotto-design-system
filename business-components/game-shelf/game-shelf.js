(() => {
  const carousels = new WeakMap();
  const results = new WeakMap();
  const catalogs = new WeakMap();
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)");

  function initCarousel(root) {
    if (carousels.has(root)) return;

    const slides = [...root.querySelectorAll("[data-shelf-slide]")];
    if (!slides.length) return;

    const track = root.querySelector("[data-shelf-track]");
    const dots = [...root.querySelectorAll("[data-shelf-to]")];
    const status = root.querySelector("[data-shelf-carousel-status]");
    const toggle = root.querySelector("[data-shelf-toggle]");
    const toggleLabel = root.querySelector("[data-shelf-toggle-label]");
    const pauseLabel = toggleLabel?.textContent ?? toggle?.getAttribute("aria-label");
    const resumeLabel = toggle?.dataset.resumeLabel;
    let index = Math.min(slides.length - 1, Math.max(0, Number.parseInt(root.dataset.shelfIndex, 10) - 1 || 0));
    let interval = 0;
    let paused = false;
    let timer;
    let previews = [];

    function wrap(position) {
      return (position % slides.length + slides.length) % slides.length;
    }

    function render(announce = false) {
      root.dataset.shelfIndex = String(index + 1);
      slides.forEach((slide, i) => {
        slide.hidden = i !== index;
        slide.toggleAttribute("data-shelf-active", i === index);
      });
      dots.forEach(dot => {
        if (Number(dot.dataset.shelfTo) === index + 1) dot.setAttribute("aria-current", "true");
        else dot.removeAttribute("aria-current");
      });

      if (track && slides.length > 1) {
        previews.forEach(preview => preview.remove());
        previews = [-2, -1, 1, 2].map(offset => {
          const preview = slides[wrap(index + offset)].cloneNode(true);
          preview.removeAttribute("id");
          preview.removeAttribute("data-shelf-slide");
          preview.removeAttribute("data-shelf-active");
          preview.querySelectorAll("[id]").forEach(node => node.removeAttribute("id"));
          preview.hidden = false;
          preview.inert = true;
          preview.setAttribute("aria-hidden", "true");
          preview.dataset.shelfOffset = String(offset);
          return preview;
        });
        track.append(...previews);
      }

      if (announce && status) {
        status.textContent = `${slides[index].dataset.shelfLabel ?? ""} (${index + 1}/${slides.length})`.trim();
      }
    }

    function schedule() {
      clearTimeout(timer);
      if (!interval || paused || slides.length < 2 || !root.isConnected || document.hidden ||
          reduceMotion.matches || root.matches(":hover, :focus-within")) return;
      timer = setTimeout(() => {
        if (!root.isConnected || document.hidden || root.matches(":hover, :focus-within") || reduceMotion.matches) return;
        go(wrap(index + 1), false);
      }, interval);
    }

    function go(next, announce = true) {
      if (next !== index) {
        index = next;
        render(announce);
      }
      schedule();
    }

    function setIntervalMs(value) {
      const ms = Number(value);
      interval = Number.isInteger(ms) && ms > 0 && ms <= 2147483647 ? ms : 0;
      schedule();
    }

    root.addEventListener("click", event => {
      const control = event.target.closest("[data-shelf-step], [data-shelf-to], [data-shelf-toggle]");
      if (!control || control.closest("[data-lt-shelf-carousel]") !== root) return;
      if (control === toggle) {
        paused = !paused;
        const label = paused ? resumeLabel : pauseLabel;
        toggle.setAttribute("aria-pressed", String(paused));
        if (toggleLabel && label) toggleLabel.textContent = label;
        schedule();
      } else if (control.hasAttribute("data-shelf-step")) {
        const direction = Number(control.dataset.shelfStep);
        if (direction === -1 || direction === 1) go(wrap(index + direction));
      } else {
        const position = Number(control.dataset.shelfTo) - 1;
        if (Number.isInteger(position) && position >= 0 && position < slides.length) go(position);
      }
    });

    root.addEventListener("keydown", event => {
      if (!event.target.closest("[data-shelf-carousel-controls]")) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      go(wrap(index + (event.key === "ArrowLeft" ? -1 : 1)));
    });

    for (const name of ["pointerenter", "pointerleave", "focusin", "focusout"]) {
      root.addEventListener(name, () => queueMicrotask(schedule));
    }

    for (const control of root.querySelectorAll("[data-shelf-carousel-controls]")) {
      control.hidden = slides.length < 2;
    }
    carousels.set(root, { setIntervalMs, schedule });
    render();
    setIntervalMs(root.dataset.autoplayMs);
  }

  function initCatalog(root) {
    if (catalogs.has(root)) return;
    const controls = [...root.querySelectorAll("[data-shelf-category]")];
    const cards = [...root.querySelectorAll("[data-shelf-game-category]")];
    const empty = root.querySelector("[data-shelf-empty]");

    function select(category) {
      if (!controls.some(control => control.dataset.shelfCategory === category)) return;
      for (const control of controls) {
        const selected = control.dataset.shelfCategory === category;
        control.setAttribute("aria-pressed", String(selected));
        control.classList.toggle("lt-button--solid", selected);
        control.classList.toggle("lt-button--outline", !selected);
      }
      for (const card of cards) {
        card.hidden = category !== "all" && !card.dataset.shelfGameCategory.split(/\s+/).includes(category);
      }
      if (empty) empty.hidden = cards.some(card => !card.hidden);
    }

    root.addEventListener("click", event => {
      const control = event.target.closest("[data-shelf-category]");
      if (control?.closest("[data-lt-shelf-catalog]") === root) select(control.dataset.shelfCategory);
    });
    catalogs.set(root, select);
    select(controls.find(control => control.getAttribute("aria-pressed") === "true")?.dataset.shelfCategory ?? "all");
  }

  function initResults(root) {
    if (results.has(root)) return;
    const list = root.querySelector("[data-shelf-results]");
    const sort = root.querySelector("[data-shelf-sort]");
    const count = root.querySelector("[data-shelf-count]");
    const clear = root.querySelector("[data-shelf-clear]");
    const empty = root.querySelector("[data-shelf-empty]");
    if (!list || !sort || !count || !clear) return;

    const cards = [...list.children];
    let filters = {};

    function render() {
      const criteria = Object.entries(filters);
      const ordered = [...cards];
      if (sort.value === "price-desc") ordered.sort((a, b) => Number(b.dataset.price) - Number(a.dataset.price));
      if (sort.value === "price-asc") ordered.sort((a, b) => Number(a.dataset.price) - Number(b.dataset.price));
      const active = list.contains(document.activeElement) ? document.activeElement : null;

      let total = 0;
      for (const card of ordered) {
        card.hidden = !criteria.every(([key, value]) => card.dataset[key] === String(value));
        if (!card.hidden) total++;
      }
      list.append(...ordered);
      if (active && !active.closest("[hidden]")) active.focus({ preventScroll: true });

      count.textContent = count.dataset.shelfCount.replace("{count}", String(total));
      clear.querySelector(".lt-button__label").textContent =
        clear.dataset.shelfClear.replace("{count}", String(criteria.length));
      clear.hidden = criteria.length === 0;
      if (empty) empty.hidden = total > 0;
    }

    function setFilters(criteria) {
      filters = { ...criteria };
      render();
    }

    clear.addEventListener("click", () => {
      const event = new CustomEvent("lt:shelf-clear", { bubbles: true, cancelable: true, detail: { filters: { ...filters } } });
      if (!root.dispatchEvent(event)) return;
      const restoreFocus = document.activeElement === clear;
      setFilters({});
      if (restoreFocus) root.querySelector(".lt-field__trigger")?.focus();
    });
    sort.addEventListener("change", render);
    root.addEventListener("click", event => {
      const control = event.target.closest("[data-shelf-game-more]");
      if (control?.closest("[data-lt-shelf-results]") === root) {
        control.dispatchEvent(new CustomEvent("lt:game-more", {
          bubbles: true,
          detail: { gameId: control.dataset.shelfGameMore, trigger: control }
        }));
      }
    });

    results.set(root, setFilters);
    render();
  }

  function init(root = document) {
    const components = [
      ["[data-lt-shelf-carousel]", initCarousel],
      ["[data-lt-shelf-catalog]", initCatalog],
      ["[data-lt-shelf-results]", initResults]
    ];
    for (const [selector, setup] of components) {
      if (root.matches?.(selector)) setup(root);
      root.querySelectorAll(selector).forEach(setup);
    }
  }

  window.ltGameShelf = {
    init,
    setCategory(root, category) { catalogs.get(root)?.(category); },
    setFilters(root, filters) { results.get(root)?.(filters); },
    setAutoplayInterval(root, ms) { carousels.get(root)?.setIntervalMs(ms); }
  };

  function rescheduleCarousels() {
    for (const root of document.querySelectorAll("[data-lt-shelf-carousel]")) carousels.get(root)?.schedule();
  }

  document.addEventListener("visibilitychange", rescheduleCarousels);
  reduceMotion.addEventListener("change", rescheduleCarousels);
  init();
})();
