(() => {
  document.addEventListener("click", event => {
    const action = event.target.closest?.("button[data-checkout-action]");
    const bar = action?.closest("[data-lt-checkout]");
    if (!bar || action.matches(":disabled, [aria-disabled='true'], [aria-busy='true']")) return;

    bar.dispatchEvent(new CustomEvent("lt:checkout-action", {
      bubbles: true,
      detail: { action: action.dataset.checkoutAction }
    }));
  });
})();
