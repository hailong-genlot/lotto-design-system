(() => {
  const initialized = new WeakSet();

  function pageNumbers(current, last) {
    if (last <= 5) return Array.from({ length: last }, (_, i) => i + 1);
    if (current <= 3 || current === last) return [1, 2, 3, null, last];
    if (current === last - 1) return [1, null, last - 2, last - 1, last];
    return [1, null, current, null, last];
  }

  function initPagination(root) {
    const total = Number(root.dataset.total);
    const pageSize = Number(root.dataset.pageSize);
    const previous = root.querySelector("[data-page-action='previous']");
    const next = root.querySelector("[data-page-action='next']");
    const summary = root.querySelector("[data-page-summary]");
    const label = root.querySelector("[data-page-label]");
    const numbers = root.querySelector("[data-page-numbers]");
    if (!Number.isSafeInteger(total) || total < 0 || !Number.isSafeInteger(pageSize) || pageSize < 1 || !previous || !next) return;
    const last = Math.max(1, Math.ceil(total / pageSize));
    let page = Math.min(last, Math.max(1, Number.parseInt(root.dataset.page, 10) || 1));
    const disabled = root.hasAttribute("data-disabled") || total === 0;

    function render() {
      root.dataset.page = String(page);
      previous.disabled = disabled || page === 1;
      next.disabled = disabled || page === last;
      const first = total ? (page - 1) * pageSize + 1 : 0;
      if (summary) summary.textContent = `Showing ${first}–${Math.min(page * pageSize, total)} of ${total}`;
      if (label) label.textContent = `Page ${page} of ${last}`;
      if (!numbers) return;
      numbers.replaceChildren(...pageNumbers(page, last).map(position => {
        const node = document.createElement(position === null ? "span" : "button");
        if (position === null) {
          node.className = "lt-pagination__ellipsis";
          node.setAttribute("aria-hidden", "true");
        } else {
          node.className = "lt-pagination__number";
          node.type = "button";
          node.textContent = String(position);
          node.dataset.pageTo = String(position);
          node.setAttribute("aria-label", `第 ${position} 页`);
          node.disabled = disabled;
          if (!disabled && position === page) node.setAttribute("aria-current", "page");
        }
        return node;
      }));
    }

    root.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button || button.disabled || disabled) return;
      const action = button.dataset.pageAction;
      const destination = action === "previous" ? page - 1 : action === "next" ? page + 1 : Number(button.dataset.pageTo);
      if (!Number.isInteger(destination) || destination < 1 || destination > last || destination === page) return;
      const change = new CustomEvent("lt:page-change", { bubbles: true, cancelable: true, detail: { page: destination, pageSize } });
      if (!root.dispatchEvent(change)) return;
      const focused = document.activeElement === button;
      page = destination;
      render();
      if (focused && (!button.isConnected || button.disabled)) {
        (numbers?.querySelector('[aria-current="page"]') || (action === "next" ? previous : next)).focus();
      }
    });
    render();
  }

  function initTabs(root) {
    const list = root.querySelector('[role="tablist"]');
    if (!list) return;
    const tabs = [...list.querySelectorAll('[role="tab"]')];
    const enabled = tabs.filter(tab => !tab.disabled);
    if (!enabled.length) return;
    function select(target, focus = false) {
      tabs.forEach(tab => {
        const chosen = tab === target;
        tab.setAttribute("aria-selected", String(chosen));
        tab.tabIndex = chosen ? 0 : -1;
        const panel = document.getElementById(tab.getAttribute("aria-controls"));
        if (panel && root.contains(panel)) panel.hidden = !chosen;
      });
      if (focus) target.focus();
    }
    list.addEventListener("click", event => {
      const tab = event.target.closest('[role="tab"]');
      if (enabled.includes(tab)) select(tab);
    });
    list.addEventListener("keydown", event => {
      const i = enabled.indexOf(event.target);
      if (i === -1) return;
      const offset = event.key === "ArrowLeft" ? -1 : event.key === "ArrowRight" ? 1 : 0;
      let next;
      if (offset) next = enabled[(i + offset + enabled.length) % enabled.length];
      else if (event.key === "Home") next = enabled[0];
      else if (event.key === "End") next = enabled.at(-1);
      if (!next) return;
      event.preventDefault();
      select(next, true);
    });
    select(enabled.find(tab => tab.getAttribute("aria-selected") === "true") || enabled[0]);
  }

  function initBreadcrumb(root) {
    const toggle = root.querySelector("[data-crumb-toggle]");
    if (!toggle) return;
    const ancestors = root.querySelectorAll("[data-crumb-collapsed]");
    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") !== "true";
      toggle.setAttribute("aria-expanded", String(expanded));
      toggle.setAttribute("aria-label", expanded ? "收起中间层级" : "展开中间层级");
      ancestors.forEach(ancestor => { ancestor.hidden = !expanded; });
    });
  }

  function initAccountMenu(root) {
    const triggers = [...root.querySelectorAll("[data-account-toggle]")];
    const panels = new Map(triggers.map(button => [button, document.getElementById(button.getAttribute("aria-controls"))]));
    let active = triggers.find(button => button.getAttribute("aria-expanded") === "true");
    function setOpen(button, focus = false) {
      const previous = active;
      active = button;
      for (const [trigger, panel] of panels) {
        const open = trigger === active;
        trigger.setAttribute("aria-expanded", String(open));
        if (panel && root.contains(panel)) panel.hidden = !open;
      }
      if (focus) previous?.focus();
    }
    for (const button of triggers) button.addEventListener("click", () => setOpen(active === button ? null : button));
    root.addEventListener("keydown", event => {
      if (active && event.key === "Escape") { event.preventDefault(); setOpen(null, true); }
    });
    root.addEventListener("focusout", event => {
      if (active && event.relatedTarget && !root.contains(event.relatedTarget)) setOpen(null);
    });
    document.addEventListener("pointerdown", event => {
      if (active && !root.contains(event.target)) setOpen(null);
    });
    setOpen(active);
  }

  function initSelection(root) {
    root.addEventListener("click", event => {
      const link = event.target.closest("button[data-nav-item]");
      if (!link || link.closest("[data-nav-selection]") !== root || link.disabled) return;
      root.querySelectorAll("[data-nav-item][aria-current]").forEach(item => item.removeAttribute("aria-current"));
      link.setAttribute("aria-current", "page");
      root.dispatchEvent(new CustomEvent("lt:nav-select", { bubbles: true, detail: { item: link } }));
    });
  }

  function init(root = document) {
    for (const [selector, setup] of [["[data-lt-pagination]", initPagination], ["[data-lt-tabs]", initTabs],
      ["[data-lt-breadcrumb]", initBreadcrumb], ["[data-lt-account-menu]", initAccountMenu], ["[data-nav-selection]", initSelection]]) {
      const elements = [...root.querySelectorAll(selector)];
      if (root.matches?.(selector)) elements.unshift(root);
      for (const element of elements) {
        if (initialized.has(element)) continue;
        setup(element);
        initialized.add(element);
      }
    }
  }
  window.ltNavigation = { init };
  init();
})();
