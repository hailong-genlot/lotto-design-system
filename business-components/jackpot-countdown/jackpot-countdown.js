(() => {
  const countdowns = new WeakMap();
  const selectors = "[data-lt-countdown]";
  const zonedTime = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(?::\d{2}(?:\.\d+)?)?(?:Z|[+-]\d{2}:\d{2})$/;

  function stop(element) {
    if (!countdowns.has(element)) return;
    clearTimeout(countdowns.get(element));
    countdowns.delete(element);
    element.dataset.countdownState = "stopped";
  }

  function start(element, timestamp = element.dataset.countdownEnd) {
    if (typeof timestamp !== "string" || !zonedTime.test(timestamp)) return false;
    const end = Date.parse(timestamp);
    if (!Number.isFinite(end)) return false;

    const parts = [...element.querySelectorAll("[data-countdown-unit]")];
    const hasDays = parts.some(part => part.dataset.countdownUnit === "days");
    if (!parts.length) return false;
    stop(element);

    function render() {
      if (!element.isConnected) { stop(element); return; }

      const milliseconds = Math.max(0, end - Date.now());
      const seconds = Math.ceil(milliseconds / 1000);
      const hours = Math.floor(seconds / 3600);
      const values = {
        days: Math.floor(hours / 24),
        hours: hasDays ? hours % 24 : hours,
        minutes: Math.floor(seconds / 60) % 60,
        seconds: seconds % 60
      };
      for (const part of parts) {
        const amount = values[part.dataset.countdownUnit];
        if (amount === undefined) continue;
        const value = String(amount).padStart(2, "0");
        if (part.textContent !== value) part.textContent = value;
      }

      if (!seconds) {
        stop(element);
        element.dataset.countdownState = "expired";
        element.dispatchEvent(new CustomEvent("lt:countdown-expire", { bubbles: true, detail: { timestamp } }));
        return;
      }
      element.dataset.countdownState = "running";
      countdowns.set(element, setTimeout(render, milliseconds % 1000 || 1000));
    }

    render();
    return true;
  }

  function init(root = document) {
    const elements = root.matches?.(selectors) ? [root] : root.querySelectorAll(selectors);
    for (const element of elements) {
      if (!element.dataset.countdownState && element.dataset.countdownEnd) start(element);
    }
  }

  window.ltCountdown = { init, start, stop };
  init();
})();
