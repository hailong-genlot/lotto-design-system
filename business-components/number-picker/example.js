(() => {
  const root = document.querySelector("[data-lt-pick-panel]");
  const first = [11, 12, 13, 15, 16, 17];
  const second = [3, 4, 5, 13, 14, 16];
  const defaultLine = { mode: "subscribe", plus: false, draws: 1, price: "Rs 30" };
  const locale = new Intl.NumberFormat("en", { maximumFractionDigits: 2 });
  const priceFor = ({ plus, draws }) => `Rs ${locale.format((30 + (plus ? 20 : 0)) * draws)}`;

  window.ltNumberPicker.init(root, {
    numbers: Array.from({ length: 40 }, (_, index) => index + 1),
    selectionSize: 6,
    selection: first,
    lines: [{ ...defaultLine, numbers: first }, { ...defaultLine, numbers: second }],
    activeLine: 0,
    priceFor
  });

  window.ltNumberPicker.initSettings(document.querySelector("#play-settings"));
  root.addEventListener("lt:pick-save", event => {
    const { numbers, draws } = event.detail;
    root.querySelector("[data-pick-message]").textContent =
      `Selection ready to save · ${numbers.join(", ")} · ${draws} draw(s).`;
  });
})();
