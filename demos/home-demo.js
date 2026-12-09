(() => {
  const drawGames = [
    { id: "loto", name: "Loto", logo: "../assets/game-shelf/loto.svg", draw: "Saturday · 8:00 PM", prize: 32000000, shortPrize: "32M" },
    { id: "loto-plus", name: "Loto Plus", logo: "../assets/game-shelf/loto-plus.svg", draw: "Saturday · 8:00 PM", prize: 16000000, shortPrize: "16M" },
    { id: "loto-vert", name: "Loto Vert", logo: "../assets/game-shelf/loto-vert.svg", draw: "Wednesday · 8:00 PM", prize: 8500000, shortPrize: "8.5M" },
    { id: "hot-picks", name: "Hot Picks", logo: "../assets/game-shelf/hot-picks.svg", draw: "Saturday · 8:00 PM", prize: 2000000, shortPrize: "2M" }
  ];

  const tickets = [
    { id: "stroke-of-luck", name: "Stroke of Luck", price: 100, prize: 200000 },
    { id: "flipping-fortunes", name: "Flipping Fortunes", price: 50, prize: 1000000 },
    { id: "turbo-twist", name: "Turbo Twist", price: 20, prize: 5000 },
    { id: "vip-bonus", name: "VIP Triple Bonus", price: 100, prize: 100000 },
    { id: "dodgem-dosh", name: "Dodgem Dosh", price: 50, prize: 500000 },
    { id: "holiday-bucks", name: "Holiday Bucks", price: 50, prize: 75000 },
    { id: "multiplier", name: "7·11·21 Multiplier", price: 20, prize: 20000 },
    { id: "super-puck-shot", name: "Super Puck Shot", price: 40, prize: 75000 },
    { id: "sweater-cash", name: "Ugly Sweater Cash", price: 40, prize: 20000 },
    { id: "super-pud-shot", name: "Super Pud Shot", price: 40, prize: 50000 },
    { id: "gingerbread", name: "Ginger Bread", price: 20, prize: 5000 },
    { id: "festive-50", name: "Festive 50 or 100", price: 20, prize: 100 }
  ];

  const formatAmount = new Intl.NumberFormat("en-MU");
  const money = amount => `Rs ${formatAmount.format(amount)}`;
  const games = new Map([...drawGames, ...tickets].map(game => [game.id, game]));
  const resultsHref = id => `./draw-results-demo.html?game=${id}#latest-draw`;
  const summary = document.querySelector("[data-draw-summary]");
  const latestResults = Object.fromEntries(drawGames.map(game => {
    const draw = window.ilotteryDemoDraws[game.id];
    return [game.id, {
      id: draw.drawId,
      date: draw.date,
      name: draw.name,
      logo: game.id === "loto" ? "../assets/draw-results/loto-results.svg" : game.logo,
      numbers: draw.numbers.map(number => String(number).padStart(2, "0")),
      detailsHref: resultsHref(game.id)
    }];
  }));
  ltDrawResults.setSummary(summary, latestResults);

  const draws = document.querySelector("#draw-grid");
  const catalog = document.querySelector("#instant-tickets");
  const grid = catalog.querySelector("[data-shelf-results]");
  const search = catalog.querySelector("#ticket-search");
  const sort = catalog.querySelector("[data-shelf-sort]");
  const bands = [...catalog.querySelectorAll("[data-ticket-band]")];
  const showMore = catalog.querySelector("#more-tickets");
  const dialog = document.querySelector("#game-dialog");
  const gameResultsLink = dialog.querySelector("[data-game-results]");
  const step = 8;
  let limit = step;

  draws.innerHTML = drawGames.map(game => `
    <article class="lt-game-card home-draw-card" data-brand="${game.id}">
      <img class="lt-game-card__logo" src="${game.logo}" width="120" height="56" alt="${game.name}">
      <p class="lt-game-card__schedule"><img src="../icons/calendar.svg" width="16" height="16" alt="">${game.draw}</p>
      <div class="lt-game-card__prize">
        <p class="lt-game-card__prize-label">${game.id === "hot-picks" ? "Top prize" : "Demo jackpot"}</p>
        <p class="lt-game-card__amount">Rs ${game.shortPrize}</p>
      </div>
      <button type="button" class="lt-button lt-button--solid lt-button--medium lt-button--pill lt-game-shelf__inverse" data-game="${game.id}" aria-label="View ${game.name} details"><span class="lt-button__label">View Game</span></button>
    </article>`
  ).join("");

  grid.innerHTML = tickets.map(ticket => `
    <article class="lt-instant-tile" data-price="${ticket.price}" data-band="${ticket.price <= 50 ? "lower" : "upper"}" data-game-id="${ticket.id}">
      <div class="lt-instant-tile__media">
        <button type="button" class="lt-instant-tile__artwork" data-game="${ticket.id}" aria-label="View ${ticket.name} ticket">
          <img class="lt-instant-tile__image" src="./home-assets/${ticket.id}.webp" width="460" height="258" loading="lazy" alt="">
        </button>
      </div>
      <div class="lt-instant-tile__bar">
        <p class="lt-instant-tile__price">${money(ticket.price)}</p>
        <p class="lt-instant-tile__prize">Up to ${money(ticket.prize)}</p>
        <button type="button" class="lt-button lt-button--icon lt-button--plain lt-instant-tile__more" data-shelf-game-more="${ticket.id}" aria-label="More about ${ticket.name}"><img class="lt-button__icon" src="../icons/more.svg" width="20" height="20" alt=""></button>
      </div>
    </article>`
  ).join("");

  const cards = [...grid.children];
  catalog.setAttribute("data-lt-shelf-results", "");
  ltGameShelf.init(catalog);

  function updatePreview() {
    const matched = [...grid.children].filter(card => !card.hidden);
    matched.forEach((card, index) => card.toggleAttribute("data-preview-hidden", index >= limit));
    showMore.hidden = matched.length <= limit;
    return matched;
  }

  function selectBand(selected) {
    for (const button of bands) {
      const active = button.dataset.ticketBand === selected;
      button.setAttribute("aria-pressed", String(active));
      button.classList.toggle("lt-button--solid", active);
      button.classList.toggle("lt-button--outline", !active);
    }
  }

  function updateFilters() {
    limit = step;
    const query = search.value.trim().toLowerCase();
    const band = bands.find(button => button.getAttribute("aria-pressed") === "true").dataset.ticketBand;
    const filters = {};
    if (band !== "all") filters.band = band;
    if (query) {
      for (const card of cards) {
        const matches = games.get(card.dataset.gameId).name.toLowerCase().includes(query);
        card.dataset.searchMatch = String(matches);
      }
      filters.searchMatch = "true";
    }
    ltGameShelf.setFilters(catalog, filters);
    updatePreview();
  }

  for (const button of bands) {
    button.addEventListener("click", () => {
      selectBand(button.dataset.ticketBand);
      updateFilters();
    });
  }
  search.addEventListener("input", updateFilters);
  sort.addEventListener("change", () => {
    limit = step;
    updatePreview();
  });
  catalog.addEventListener("lt:shelf-clear", event => {
    event.preventDefault();
    selectBand("all");
    search.value = "";
    search.dispatchEvent(new Event("input", { bubbles: true }));
    bands[0].focus();
  });
  showMore.addEventListener("click", () => {
    const firstNew = limit;
    limit += step;
    updatePreview()[firstNew]?.querySelector("[data-game]").focus();
  });
  updatePreview();

  function showGame(id, trigger) {
    const game = games.get(id);
    if (!game) return;
    const facts = game.draw
      ? [["Next draw", game.draw], [id === "hot-picks" ? "Top prize" : "Demo jackpot", money(game.prize)]]
      : [["Ticket price", money(game.price)], ["Top prize", money(game.prize)]];
    dialog.querySelector("#game-title").textContent = game.name;
    dialog.querySelector("#game-facts").innerHTML = facts.map(([key, value]) => `<dt>${key}</dt><dd>${value}</dd>`).join("");
    gameResultsLink.hidden = !game.draw;
    if (game.draw) gameResultsLink.href = resultsHref(id);
    ltFeedback.openDialog(dialog, trigger);
  }

  document.querySelector("main").addEventListener("click", event => {
    const trigger = event.target.closest("[data-game]");
    if (trigger) showGame(trigger.dataset.game, trigger);
  });
  catalog.addEventListener("lt:game-more", event => showGame(event.detail.gameId, event.detail.trigger));
})();
