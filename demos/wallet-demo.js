(() => {
  const wallet = window.ltDemoWallet;
  const { statuses, money, kindName, transactionAmount, receiptDetails } = wallet;
  const entry = new URLSearchParams(location.search);
  const configs = {
    deposit: {
      intro: "Choose how much to add to your wallet.",
      optionsLabel: "Payment method",
      initialAmount: "500",
      ...wallet.limits.deposit,
      presets: [100, 250, 500, 1000],
      methods: wallet.methods.deposit,
      outcome: "completed"
    },
    withdraw: {
      intro: "Choose how much to send to a saved account.",
      optionsLabel: "Withdraw to",
      initialAmount: "",
      ...wallet.limits.withdraw,
      presets: [200, 500, 1000],
      methods: wallet.methods.withdraw,
      outcome: "pending"
    }
  };

  const get = id => document.getElementById(id);
  const panels = { deposit: get("deposit-panel"), withdraw: get("withdraw-panel") };
  const history = get("wallet-history");
  const dialog = get("transaction-dialog");
  let state, flows;

  const icon = (name, size, klass = "") => `<img class="${klass}" src="../icons/${name}.svg" width="${size}" height="${size}" alt="">`;
  const badge = status => `<span class="lt-tag lt-tag--${statuses[status].tag}">${statuses[status].label}</span>`;

  function parseAmount(value) {
    const match = /^(\d{1,8})(?:\.(\d{0,2}))?$/.exec(value.trim());
    if (!match) return null;
    return Number(match[1]) * 100 + Number((match[2] || "").padEnd(2, "0"));
  }

  function validate(kind, value) {
    const config = configs[kind];
    const amount = parseAmount(value);
    if (!value.trim()) return "Enter an amount.";
    if (amount === null) return "Use numbers and up to two decimal places, for example 500.00.";
    if (amount < config.minimum) return `Enter at least ${money(config.minimum)}.`;
    if (kind === "withdraw" && amount > state.available) return `You can withdraw up to ${money(state.available)}.`;
    if (kind === "deposit" && amount > config.maximum) return `Enter ${money(config.maximum)} or less.`;
    return "";
  }

  function steps(active) {
    return `<ol class="wallet-steps" aria-label="Transaction progress">
      ${["Details", "Review", "Result"].map((label, index) => {
        const attrs = index === active ? 'aria-current="step"' : index < active ? "data-done" : "";
        const marker = index < active ? icon("check", 14) : index + 1;
        return `<li ${attrs}><b aria-hidden="true">${marker}</b><span>${label}</span></li>`;
      }).join("")}
    </ol>`;
  }

  function action(label, name, style = "solid", submit = false) {
    const loading = name === "confirm" ? `${icon("loader", 16, "lt-button__spinner")}<span class="lt-button__loading-label">Submitting…</span>` : "";
    const arrow = name === "review" ? icon("arrow-right", 16, "lt-button__icon") : "";
    return `<button type="${submit ? "submit" : "button"}" class="lt-button lt-button--${style} lt-button--medium wallet-fit-button" data-action="${name}">
      ${loading}<span class="lt-button__label">${label}</span>${arrow}
    </button>`;
  }

  function details(kind) {
    const config = configs[kind];
    const formState = flows[kind];
    const withdraw = kind === "withdraw";
    const hint = withdraw ? "" : `Limits per deposit ${money(config.minimum)}–${money(config.maximum)}`;
    const presets = [
      ...config.presets.map(value => ({ value: value * 100, label: `Rs ${value.toLocaleString("en")}` })),
      ...(withdraw ? [{ value: state.available, label: "Max" }] : [])
    ];
    return `<div class="wallet-step">
      <h2 class="wallet-step__title" tabindex="-1">${withdraw ? "Withdraw funds" : "Deposit funds"}</h2>
      <p class="wallet-step__intro wallet-muted">${config.intro}</p>
      <form class="wallet-stack" data-form="details" novalidate>
        <div class="lt-field wallet-field">
          <label class="lt-field__label" for="${kind}-amount">Amount</label>
          <div class="lt-field__control">
            <span class="wallet-field__prefix" aria-hidden="true">Rs</span>
            <input id="${kind}-amount" class="lt-field__input" name="amount" type="text" inputmode="decimal" autocomplete="off" maxlength="12"
              placeholder="0.00" required aria-describedby="${kind}-hint ${kind}-error">
          </div>
          <p class="lt-field__hint" id="${kind}-hint">${hint}</p>
          <p class="lt-field__error" id="${kind}-error" aria-live="polite" hidden></p>
          <div class="wallet-presets" role="group" aria-label="Quick amounts">
            ${presets.map(({ value, label }) => `<button type="button" class="lt-button lt-button--outline lt-button--small" data-amount="${value}"
              ${label === "Max" ? 'data-max aria-label="Maximum available amount"' : 'aria-pressed="false"'}>
              <span class="lt-button__label">${label}</span></button>`).join("")}
          </div>
        </div>
        <fieldset class="wallet-options">
          <legend>${config.optionsLabel}</legend>
          ${config.methods.map((method, index) => `<label class="lt-choice lt-choice--radio wallet-option">
            <input type="radio" name="method" value="${index}" ${formState.method === index ? "checked" : ""}>
            <span class="lt-choice__mark" aria-hidden="true"></span>
            <span class="wallet-icon-tile">${icon(method.icon, 20)}</span>
            <span class="wallet-option__copy">
              <strong>${method.name} <span class="wallet-muted">${method.account}</span></strong>
              <small>${method.timing} · ${method.fee ? `${money(method.fee)} fee` : "No fee"}</small>
            </span>
          </label>`).join("")}
        </fieldset>
        <div class="wallet-actions">${action(withdraw ? "Review withdrawal" : "Review deposit", "review", "solid", true)}</div>
      </form>
    </div>`;
  }

  function summary(rows, total) {
    return `<dl class="wallet-summary">
      ${rows.map(([label, value]) => `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}
      ${total ? `<div class="wallet-summary__total"><dt>${total[0]}</dt><dd>${total[1]}</dd></div>` : ""}
    </dl>`;
  }

  function review(kind) {
    const config = configs[kind];
    const flow = flows[kind];
    const method = config.methods[flow.method];
    const amount = parseAmount(flow.amount);
    const withdraw = kind === "withdraw";
    const rows = [
      [withdraw ? "Withdrawal amount" : "Deposit amount", money(amount)],
      [withdraw ? "Destination" : "Payment method", `${method.name} ${method.account}`],
      ["Fee", money(method.fee)],
      ["Estimated arrival", method.timing]
    ];
    const total = withdraw ? ["You receive", money(amount - method.fee)] : ["Total charge", money(amount + method.fee)];
    return `<div class="wallet-step">
      <h2 class="wallet-step__title" tabindex="-1">Review your ${kindName(kind).toLowerCase()}</h2>
      <p class="wallet-step__intro wallet-muted">${withdraw ? "Check the destination and amount before submitting." : "Check the payment details before confirming."}</p>
      <form class="wallet-stack" data-form="review">
        ${summary(rows, total)}
        <div class="wallet-simulation">
          <label for="${kind}-outcome">Demo · Simulate result</label>
          <select id="${kind}-outcome" name="outcome">
            <option value="${config.outcome}">${withdraw ? "Withdrawal processing" : "Payment approved"}</option>
            <option value="failed">${withdraw ? "Submission failed" : "Payment declined"}</option>
          </select>
        </div>
        <div class="wallet-actions">
          ${action("Back", "edit", "text")}
          ${action(withdraw ? "Confirm withdrawal" : `Pay ${total[1]}`, "confirm", "solid", true)}
        </div>
      </form>
    </div>`;
  }

  function result(kind) {
    const transaction = flows[kind].transaction;
    const { status, amount } = transaction;
    const failed = status === "failed";
    const deposit = kind === "deposit";
    const title = failed ? (deposit ? "Payment declined" : "Withdrawal could not be submitted")
      : (deposit ? "Deposit complete" : "Withdrawal requested");
    const description = failed
      ? (deposit ? "Your wallet balance is unchanged. Try again or choose another payment method." : "Your wallet balance is unchanged. You can review your details and try again.")
      : (deposit ? "The funds are available in your wallet." : "The amount is reserved while your withdrawal is processed.");
    const { rows, total } = receiptDetails(transaction);
    return `<div class="wallet-step">
      <div class="wallet-result wallet-result--${status}">
        <span class="wallet-icon-tile">${icon(statuses[status].icon, 24)}</span>
        <h2 class="wallet-step__title" tabindex="-1">${title}</h2>
        <p class="wallet-result__amount">${money(amount)}</p>
        <p class="wallet-muted">${description}</p>
      </div>
      <div class="wallet-stack">
        ${summary(rows, status === "pending" ? total : null)}
        <div class="wallet-actions">
          ${action("View transaction", "receipt", "text")}
          ${action(failed ? "Try again" : `New ${kindName(kind).toLowerCase()}`, failed ? "edit" : "new")}
        </div>
      </div>
    </div>`;
  }

  function refreshDetails(kind, showErrors) {
    const panel = panels[kind];
    const input = get(`${kind}-amount`);
    const error = get(`${kind}-error`);
    if (!input) return;
    const value = parseAmount(input.value);
    const message = showErrors ? validate(kind, input.value) : "";
    input.setAttribute("aria-invalid", String(Boolean(message)));
    error.hidden = !message;
    if (error.textContent !== message) error.textContent = message;

    if (kind === "withdraw") {
      const minimum = configs.withdraw.minimum;
      const unavailable = state.available < minimum;
      get("withdraw-hint").textContent = unavailable
        ? `You need at least ${money(minimum)} available to withdraw.`
        : `Minimum ${money(minimum)} · Available ${money(state.available)}`;
      panel.querySelector("[data-max]").dataset.amount = state.available;
      panel.querySelector('[data-action="review"]').disabled = unavailable;
    }
    const presets = [...panel.querySelectorAll("[data-amount]")];
    for (const button of presets) {
      const amount = Number(button.dataset.amount);
      if (kind === "withdraw") button.disabled = amount > state.available || amount < configs.withdraw.minimum;
      if (button.hasAttribute("aria-pressed")) button.setAttribute("aria-pressed", String(amount === value && !button.disabled));
    }
  }

  function render(kind, focus = false) {
    const flow = flows[kind];
    const panel = panels[kind];
    panel.innerHTML = steps(flow.step) + [details, review, result][flow.step](kind);
    if (flow.step === 0) {
      get(`${kind}-amount`).value = flow.amount;
      refreshDetails(kind, Boolean(flow.error));
    }
    if (focus && !panel.hidden) panel.querySelector("h2").focus();
  }

  function renderWallet() {
    get("available-balance").textContent = money(state.available);
    get("pending-balance").textContent = money(state.pending);
    history.innerHTML = state.transactions.slice(0, 4).map(transaction => {
      const { id, kind, status, date, isoDate } = transaction;
      return `<li><button class="wallet-history__entry" type="button" data-transaction="${id}">
        <span class="wallet-icon-tile">${icon(kind, 18)}</span>
        <span class="wallet-history__type"><span>${kindName(kind)}</span><time class="wallet-history__date" datetime="${isoDate}">${date}</time></span>
        <span class="wallet-history__value"><span>${transactionAmount(transaction)}</span>${badge(status)}</span>
      </button></li>`;
    }).join("");
    refreshDetails("withdraw", Boolean(flows.withdraw.error));
  }

  function openReceipt(transaction, trigger) {
    const { rows, total } = receiptDetails(transaction);
    get("transaction-title").textContent = `${kindName(transaction.kind)} details`;
    get("transaction-detail").innerHTML = summary([["Status", badge(transaction.status)], ...rows], total);
    window.ltFeedback.openDialog(dialog, trigger);
  }

  function newFlow(kind) {
    return { step: 0, amount: configs[kind].initialAmount, method: 0 };
  }

  function start(initialState, tab) {
    for (const flow of Object.values(flows || {})) clearTimeout(flow.timer);
    state = initialState;
    flows = { deposit: newFlow("deposit"), withdraw: newFlow("withdraw") };
    for (const kind of Object.keys(panels)) render(kind);
    get(`${tab}-tab`).click();
    renderWallet();
  }

  function checkOrFocusAmount(kind) {
    const flow = flows[kind];
    flow.error = validate(kind, flow.amount);
    if (!flow.error) return true;
    if (flow.step !== 0) {
      flow.step = 0;
      render(kind);
    }
    refreshDetails(kind, true);
    get(`${kind}-amount`).focus();
    return false;
  }

  function submitReview(kind, form) {
    const config = configs[kind];
    const flow = flows[kind];
    if (flow.timer || !checkOrFocusAmount(kind)) return;
    const amount = parseAmount(flow.amount);
    const status = form.elements.outcome.value === "failed" ? "failed" : config.outcome;
    const button = form.querySelector('[data-action="confirm"]');
    window.ltButtons.setLoading(button, true);
    form.elements.outcome.disabled = true;
    form.querySelector('[data-action="edit"]').disabled = true;
    flow.timer = setTimeout(() => {
      flow.timer = null;
      flow.transaction = wallet.record(state, kind, amount, flow.method, status);
      flow.step = 2;
      render(kind, true);
      renderWallet();
    }, 500);
  }

  for (const [kind, panel] of Object.entries(panels)) {
    panel.addEventListener("input", event => {
      const flow = flows[kind];
      if (event.target.name !== "amount") return;
      flow.amount = event.target.value;
      if (flow.error) flow.error = validate(kind, flow.amount);
      refreshDetails(kind, Boolean(flow.error));
    });
    panel.addEventListener("change", event => {
      if (event.target.name === "method") flows[kind].method = Number(event.target.value);
    });
    panel.addEventListener("click", event => {
      const button = event.target.closest("button");
      if (!button || button.disabled) return;
      const flow = flows[kind];
      if (button.hasAttribute("data-amount")) {
        const input = get(`${kind}-amount`);
        const amount = Number(button.dataset.amount) / 100;
        input.value = Number.isInteger(amount) ? String(amount) : amount.toFixed(2);
        input.dispatchEvent(new Event("input", { bubbles: true }));
      } else if (button.dataset.action === "edit" || button.dataset.action === "new") {
        if (button.dataset.action === "new") flows[kind] = newFlow(kind);
        else flow.step = 0;
        render(kind, true);
      } else if (button.dataset.action === "receipt") {
        openReceipt(flow.transaction, button);
      }
    });
    panel.addEventListener("submit", event => {
      event.preventDefault();
      if (event.target.dataset.form === "review") {
        submitReview(kind, event.target);
      } else if (checkOrFocusAmount(kind)) {
        flows[kind].step = 1;
        render(kind, true);
      }
    });
  }

  history.addEventListener("click", event => {
    const button = event.target.closest("[data-transaction]");
    if (button) openReceipt(state.transactions.find(record => record.id === button.dataset.transaction), button);
  });
  get("reset-demo").addEventListener("click", () => {
    start(wallet.reset(), "deposit");
    get("reset-status").textContent = "Demo wallet reset.";
  });
  const firstTab = entry.get("flow") === "withdraw" ? "withdraw" : "deposit";
  start(wallet.read(), firstTab);
  const requestedReceipt = state.transactions.find(transaction => transaction.id === entry.get("transaction"));
  if (requestedReceipt) openReceipt(requestedReceipt, history.querySelector(`[data-transaction="${requestedReceipt.id}"]`));
  window.addEventListener("pageshow", event => {
    if (!event.persisted) return;
    state = wallet.read();
    renderWallet();
  });
})();
