(() => {
  const storageKey = "ilottery-demo-transactions";
  const limits = { deposit: { minimum: 10000, maximum: 1000000 }, withdraw: { minimum: 20000 } };
  const methods = {
    deposit: [
      { name: "Debit card", account: "•••• 2048", icon: "credit-card", fee: 0, timing: "Instant" },
      { name: "Mobile wallet", account: "•••• 7812", icon: "cash", fee: 0, timing: "Instant" }
    ],
    withdraw: [
      { name: "Bank account", account: "•••• 4382", icon: "bank", fee: 1500, timing: "1–2 business days" },
      { name: "Mobile wallet", account: "•••• 7812", icon: "cash", fee: 500, timing: "Within 1 business day" }
    ]
  };
  const statuses = {
    completed: { label: "Completed", tag: "success", icon: "check" },
    pending: { label: "Processing", tag: "warning", icon: "transfer" },
    failed: { label: "Failed", tag: "danger", icon: "error" }
  };
  const formatter = new Intl.NumberFormat("en", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const dateFormat = (options) => new Intl.DateTimeFormat("en-GB", { timeZone: "Indian/Mauritius", ...options });
  const shortDate = dateFormat({ day: "2-digit", month: "short" });
  const fullDate = dateFormat({ day: "2-digit", month: "short", year: "numeric" });
  const time = dateFormat({ hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  const money = cents => `Rs ${formatter.format(cents / 100)}`;
  const kindName = kind => kind === "deposit" ? "Deposit" : "Withdrawal";
  const transactionAmount = ({ kind, amount, status }) => {
    const sign = status === "failed" ? "" : kind === "deposit" ? "+" : "−";
    return `${sign}${money(amount)}`;
  };

  function buildTransaction(id, { kind, amount, methodIndex, status, timestamp }) {
    const event = new Date(timestamp);
    return {
      id, kind, amount, method: methods[kind][methodIndex], status,
      date: shortDate.format(event), dateLabel: fullDate.format(event),
      timeLabel: `${time.format(event)} MUT`, isoDate: event.toISOString()
    };
  }

  const examples = [
    { id: "WD-1002", kind: "withdraw", amount: 80000, methodIndex: 0, status: "pending", timestamp: "2026-12-04T11:18:00+04:00" },
    { id: "DP-1001", kind: "deposit", amount: 50000, methodIndex: 0, status: "completed", timestamp: "2026-12-02T17:42:00+04:00" },
    { id: "WD-1000", kind: "withdraw", amount: 35000, methodIndex: 0, status: "failed", timestamp: "2026-12-01T10:07:00+04:00" },
    { id: "DP-0999", kind: "deposit", amount: 30000, methodIndex: 1, status: "completed", timestamp: "2026-11-28T15:35:00+04:00" },
    { id: "WD-0998", kind: "withdraw", amount: 60000, methodIndex: 1, status: "completed", timestamp: "2026-11-26T09:24:00+04:00" },
    { id: "DP-0997", kind: "deposit", amount: 25000, methodIndex: 0, status: "failed", timestamp: "2026-11-23T19:06:00+04:00" }
  ];

  function initialState() {
    return {
      available: 125000,
      pending: 80000,
      bonus: 6500,
      entries: [],
      transactions: examples.map(example => buildTransaction(example.id, example))
    };
  }

  function apply(state, entry) {
    const { kind, amount, methodIndex, status, timestamp } = entry;
    const id = `${kind === "deposit" ? "DP" : "WD"}-${1003 + state.entries.length}`;
    const transaction = buildTransaction(id, entry);
    if (status === "completed") state.available += amount;
    if (status === "pending") {
      state.available -= amount;
      state.pending += amount;
    }
    state.entries.push({ kind, amount, methodIndex, status, timestamp });
    state.transactions.unshift(transaction);
    return transaction;
  }

  function valid(entry, state) {
    if (!entry || !["deposit", "withdraw"].includes(entry.kind)) return false;
    const { kind, amount, methodIndex, status, timestamp } = entry;
    const deposit = kind === "deposit";
    const maximum = limits[kind].maximum ?? state.available;
    const minimum = limits[kind].minimum;
    return Number.isSafeInteger(amount) && amount >= minimum && amount <= maximum
      && Number.isInteger(methodIndex) && Boolean(methods[kind][methodIndex])
      && (status === "failed" || status === (deposit ? "completed" : "pending"))
      && Number.isSafeInteger(timestamp) && Math.abs(timestamp) <= 8640000000000000;
  }

  function read() {
    const state = initialState();
    try {
      const stored = JSON.parse(sessionStorage.getItem(storageKey));
      if (Array.isArray(stored)) {
        for (const entry of stored) {
          if (valid(entry, state)) apply(state, entry);
        }
      }
    } catch {
      // The standalone demo also works when browser storage is unavailable.
    }
    return state;
  }

  function write(state) {
    try {
      sessionStorage.setItem(storageKey, JSON.stringify(state.entries));
    } catch {
      // The current page retains its in-memory state.
    }
  }

  function reset() {
    const state = initialState();
    write(state);
    return state;
  }

  function record(state, kind, amount, methodIndex, status) {
    const transaction = apply(state, { kind, amount, methodIndex, status, timestamp: Date.now() });
    write(state);
    return transaction;
  }

  function receiptDetails(transaction) {
    const { kind, method, amount, id, status, dateLabel, timeLabel } = transaction;
    const failed = status === "failed";
    const deposit = kind === "deposit";
    const rows = [
      ["Reference", id],
      ["Submitted", `${dateLabel} · ${timeLabel}`],
      [deposit ? "Payment method" : "Destination", `${method.name} ${method.account}`],
      ["Fee", money(failed ? 0 : method.fee)]
    ];
    if (status === "pending") rows.push(["Estimated arrival", method.timing]);
    const withdrawalTotal = status === "pending" ? "Expected payout" : "Paid to account";
    const totalLabel = failed ? "Attempted amount" : deposit ? "Added to wallet" : withdrawalTotal;
    const totalAmount = !failed && !deposit ? amount - method.fee : amount;
    return { rows, total: [totalLabel, money(totalAmount)] };
  }

  window.ltDemoWallet = { limits, methods, statuses, money, kindName, transactionAmount, receiptDetails, read, reset, record };
})();
