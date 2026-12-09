(() => {
  document.addEventListener("click", event => {
    const toggle = event.target.closest?.("[data-ticket-toggle]");
    const ticket = toggle?.closest(".lt-ticket");
    if (!ticket || toggle.disabled) return;
    const panel = document.getElementById(toggle.getAttribute("aria-controls"));
    if (!panel || panel.closest(".lt-ticket") !== ticket) return;
    const expanded = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(expanded));
    panel.hidden = !expanded;
  });
})();
