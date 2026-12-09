(() => {
  const wallet = window.ltDemoWallet;
  const { kindName, transactionAmount, receiptDetails, statuses } = wallet;
  const get = id => document.getElementById(id);
  const form = get("transactions-filters");
  const type = form.elements.namedItem("type");
  const status = get("transaction-status");
  const table = get("transactions-table");
  const rows = get("transactions-rows");
  const dialog = get("receipt-dialog");
  const clear = get("transactions-clear");
  const empty = get("transactions-empty");
  let transactions = wallet.read().transactions;

  const icon = (name, size, klass = "") => `<img class="${klass}" src="../icons/${name}.svg" width="${size}" height="${size}" alt="">`;
  const statusTag = key => `<span class="lt-tag lt-tag--${statuses[key].tag}">${statuses[key].label}</span>`;
  const focusRow = id => rows.querySelector(`[data-transaction="${id}"] button`);

  function changeUrl(update) {
    const url = new URL(location.href);
    update(url.searchParams);
    if (url.href === location.href) return;
    try {
      history.replaceState(null, "", url);
    } catch {
      // Some browsers restrict URL updates for local files. Filtering still works.
    }
  }

  function setStatus(value) {
    status.value = value;
    status.dispatchEvent(new Event("change"));
  }

  function render() {
    const matches = transactions.filter(transaction =>
      (type.value === "all" || transaction.kind === type.value)
      && (status.value === "all" || transaction.status === status.value));
    const filtered = type.value !== "all" || status.value !== "all";
    clear.hidden = !filtered;
    const label = matches.length === 1 ? "transaction" : "transactions";
    get("transactions-count").textContent = filtered
      ? `${matches.length} of ${transactions.length} transactions`
      : `${matches.length} ${label}`;
    table.hidden = matches.length === 0;
    empty.hidden = matches.length !== 0;
    rows.innerHTML = matches.map(transaction => {
      const { id, kind, isoDate, dateLabel, timeLabel } = transaction;
      const positive = kind === "deposit" && transaction.status === "completed";
      return `<tr role="row" data-transaction="${id}">
        <td role="cell" class="transactions-table__type">
          <div class="transactions-table__identity">
            <span class="wallet-icon-tile">${icon(kind, 18)}</span>
            <span><strong>${kindName(kind)}</strong><small>${id}</small></span>
          </div>
        </td>
        <td role="cell" class="transactions-table__time">
          <time datetime="${isoDate}"><span>${dateLabel}</span><span>${timeLabel}</span></time>
        </td>
        <td role="cell" class="transactions-table__status">${statusTag(transaction.status)}</td>
        <td role="cell" class="transactions-table__amount">
          <span${positive ? ' class="transactions-table__amount--positive"' : ""}>${transactionAmount(transaction)}</span>
        </td>
        <td role="cell" class="transactions-table__action">
          <button class="lt-button lt-button--icon lt-button--plain" type="button" aria-label="View ${kindName(kind).toLowerCase()} ${id}" aria-haspopup="dialog">
            ${icon("chevron-right", 18, "lt-button__icon")}
          </button>
        </td>
      </tr>`;
    }).join("");
  }

  function applyFilters() {
    changeUrl(params => {
      for (const [key, value] of [["type", type.value], ["status", status.value]]) {
        if (value === "all") params.delete(key);
        else params.set(key, value);
      }
    });
    render();
  }

  function resetFilters() {
    type.value = "all";
    setStatus("all");
    applyFilters();
    form.querySelector('input[name="type"]:checked').focus();
  }

  function restoreFilters() {
    const params = new URLSearchParams(location.search);
    const currentType = params.get("type");
    const currentStatus = params.get("status");
    type.value = ["deposit", "withdraw"].includes(currentType) ? currentType : "all";
    setStatus(Object.hasOwn(statuses, currentStatus) ? currentStatus : "all");
    render();
  }

  function openReceipt(transaction, opener) {
    const { kind, status } = transaction;
    const deposit = kind === "deposit";
    const { rows, total } = receiptDetails(transaction);
    const notes = {
      failed: deposit ? "No funds were added to your wallet." : "Your available balance was unchanged.",
      pending: "The withdrawal amount is reserved while it is being processed.",
      completed: deposit ? "These funds were added to your wallet." : "The payout was sent to your saved account."
    };
    get("receipt-body").innerHTML = `<div class="receipt-amount">
      <p class="receipt-amount__kind">${kindName(kind)}</p>
      <p class="receipt-amount__value">${transactionAmount(transaction)}</p>
      ${statusTag(status)}
    </div>
    ${window.ltDemoAccount.summary(rows, total)}
    <p class="receipt-note">${icon("info", 16)}<span>${notes[status]}</span></p>`;
    if (opener) opener.focus({ preventScroll: true });
    window.ltFeedback.openDialog(dialog, opener);
  }

  form.addEventListener("change", applyFilters);
  form.addEventListener("submit", event => event.preventDefault());
  clear.addEventListener("click", resetFilters);
  get("transactions-empty-clear").addEventListener("click", resetFilters);
  rows.addEventListener("click", event => {
    const row = event.target.closest("[data-transaction]");
    if (!row) return;
    const transaction = transactions.find(record => record.id === row.dataset.transaction);
    openReceipt(transaction, row.querySelector("button"));
  });
  dialog.addEventListener("close", () => changeUrl(params => params.delete("transaction")));
  window.addEventListener("pageshow", event => {
    if (!event.persisted) return;
    transactions = wallet.read().transactions;
    render();
  });

  restoreFilters();
  const requestedId = new URLSearchParams(location.search).get("transaction");
  const requestedReceipt = transactions.find(transaction => transaction.id === requestedId);
  if (requestedReceipt) openReceipt(requestedReceipt, focusRow(requestedReceipt.id));
})();
