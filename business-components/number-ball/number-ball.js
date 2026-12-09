(() => {
  const picker = "[data-lt-number-picker]";
  const control = "button.lt-number-ball[data-number][aria-pressed]";

  document.addEventListener("click", event => {
    const button = event.target.closest?.(control);
    const root = button?.closest(picker);
    if (!root || button.disabled) return;

    const selected = button.getAttribute("aria-pressed") !== "true";
    const values = [...root.querySelectorAll(control)].filter(item =>
      item.closest(picker) === root && (item === button ? selected : item.getAttribute("aria-pressed") === "true")
    ).map(item => item.dataset.number);
    const change = new CustomEvent("lt:number-change", {
      bubbles: true,
      cancelable: true,
      detail: { number: button.dataset.number, selected, values }
    });

    if (root.dispatchEvent(change)) button.setAttribute("aria-pressed", String(selected));
  });
})();
