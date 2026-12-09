(() => {
  const wallet = window.ltDemoWallet;
  const { money, kindName, transactionAmount, statuses } = wallet;
  const get = id => document.getElementById(id);
  const ticketList = get("account-tickets");
  const transactionList = get("account-transactions");
  const { openDialog, receiptUrl, summary } = window.ltDemoAccount;
  const draw = { date: "Sat, 12 Dec", time: "19:00 MUT", timestamp: "2026-12-12T19:00:00+04:00" };
  const tickets = [
    { id: "LT-02481", game: "Loto", numbers: ["04", "09", "17", "25", "31", "38"] },
    { id: "LP-02482", game: "Loto Plus", numbers: ["02", "11", "19", "24", "33", "37"] }
  ];

  const icon = (name, size) => `<img src="../icons/${name}.svg" width="${size}" height="${size}" alt="">`;
  const tile = name => `<span class="wallet-icon-tile">${icon(name, 18)}</span>`;

  function renderTickets() {
    get("open-tickets-count").textContent = `${tickets.length} open`;
    ticketList.innerHTML = tickets.map(({ id, game }) => `
      <li><button class="account-list__entry" type="button" data-ticket="${id}">
        ${tile("lottery-ticket")}
        <span class="account-list__label">
          <span>${game}</span><small>${id} · Draw <time datetime="${draw.timestamp}">${draw.date}</time></small>
        </span>
        ${icon("chevron-right", 16)}
      </button></li>`).join("");
  }

  function renderWallet() {
    const state = wallet.read();
    get("account-available").textContent = money(state.available);
    get("account-pending").textContent = money(state.pending);
    get("account-bonus").textContent = money(state.bonus);
    transactionList.innerHTML = state.transactions.slice(0, 3).map(transaction => {
      const { id, kind, status, date, isoDate } = transaction;
      const { label, tag } = statuses[status];
      return `<li><a class="account-list__entry" href="${receiptUrl(id)}">
        ${tile(kind)}
        <span class="account-list__label">
          <span>${kindName(kind)}</span><time datetime="${isoDate}">${date}</time>
        </span>
        <span class="account-list__value">
          <span>${transactionAmount(transaction)}</span><span class="lt-tag lt-tag--${tag}">${label}</span>
        </span>
      </a></li>`;
    }).join("");
  }

  ticketList.addEventListener("click", event => {
    const trigger = event.target.closest("[data-ticket]");
    if (!trigger) return;
    const ticket = tickets.find(item => item.id === trigger.dataset.ticket);
    const rows = [
      ["Ticket", ticket.id],
      ["Draw", `${draw.date} · ${draw.time}`],
      ["Status", '<span class="lt-tag lt-tag--info">Awaiting draw</span>']
    ];
    const numbers = `<div><h3 id="ticket-numbers-title">Your numbers</h3>
      <ul class="account-ticket-numbers" aria-labelledby="ticket-numbers-title">${ticket.numbers.map(number => `<li>${number}</li>`).join("")}</ul>
    </div>`;
    openDialog(`${ticket.game} ticket`, "lottery-ticket", summary(rows) + numbers, trigger);
  });
  window.addEventListener("pageshow", event => {
    if (event.persisted) renderWallet();
  });

  renderTickets();
  renderWallet();
})();
