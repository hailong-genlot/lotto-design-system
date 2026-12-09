(() => {
  const games = window.ilotteryDemoDraws;

  const countFormat = new Intl.NumberFormat("en-MU");
  const dateFormat = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", day: "numeric", month: "short", year: "numeric" });
  const detail = document.querySelector("[data-draw-detail]");
  const heading = detail.querySelector("#current-title");
  const drawDate = detail.querySelector("[data-draw-date]");
  const latestButton = detail.querySelector("[data-latest]");
  const firstNumber = detail.querySelector("[data-first-number]");
  const prizeRows = document.querySelector("[data-prize-rows]");
  const prizeStatus = document.querySelector("[data-prize-status]");
  const gameChoices = document.querySelector(".results-games");
  const history = document.querySelector("[data-draw-history]");
  const rangeLabel = history.querySelector("[data-range-label]");
  const historyDates = [...history.querySelectorAll("[data-date-value]")];
  const requestedGame = new URLSearchParams(location.search).get("game");
  let currentGame = Object.hasOwn(games, requestedGame) ? requestedGame : "loto";

  const records = Object.fromEntries(Object.entries(games).map(([game, details]) => [
    game,
    Array.from({ length: 10 }, (_, index) => {
      const date = new Date(details.date);
      date.setUTCDate(date.getUTCDate() - 7 * index);
      const numbers = details.numbers
        .map(number => (number - 1 + index * 7) % details.max + 1)
        .sort((a, b) => a - b)
        .map(number => String(number).padStart(2, "0"));
      return {
        game,
        id: String(details.drawId - index),
        date: date.toISOString().slice(0, 10),
        name: details.name,
        numbers,
        logo: game === "loto" ? undefined : `../assets/game-shelf/${game}.svg`,
        first: game === "hot-picks" ? numbers[(index + 1) % numbers.length] : null,
        prizes: getPrizes(game, numbers.length, index)
      };
    })
  ]));

  function getPrizes(game, ballCount, index) {
    if (game === "hot-picks") {
      return [["First number", 8 + index, 5000], ["Any number", 122 + index * 3, 800]];
    }
    const jackpot = { loto: 32000000, "loto-plus": 16000000, "loto-vert": 8500000 }[game];
    return [
      [`Match ${ballCount}`, index % 3 === 1 ? 1 : 0, index % 3 === 1 ? jackpot : null],
      [`Match ${ballCount - 1}`, 9 + index * 2, 62000 - index * 700],
      [`Match ${ballCount - 2}`, 412 + index * 13, 1150 + index * 20],
      [`Match ${ballCount - 3}`, 7204 - index * 109, 150]
    ];
  }

  function updateDetail() {
    const gameRecords = records[currentGame];
    const record = gameRecords.find(draw => draw.date === drawDate.dateTime);
    const latest = record === gameRecords[0];
    heading.textContent = latest ? `Latest ${record.name} results` : `${record.name} draw results`;
    latestButton.hidden = latest;

    firstNumber.hidden = !record.first;
    firstNumber.textContent = record.first ? `First number drawn: ${record.first}` : "";
    if (record.first) {
      for (const ball of detail.querySelectorAll("[data-draw-numbers] li")) {
        if (ball.textContent === record.first) {
          ball.classList.add("results-first-ball");
          ball.setAttribute("aria-label", `${record.first}, first number drawn`);
        }
      }
    }

    prizeRows.innerHTML = record.prizes.map(([tier, winners, prize]) => `
      <tr role="row">
        <th scope="row" role="rowheader">${tier}</th>
        <td role="cell">${countFormat.format(winners)}</td>
        <td role="cell">${prize === null ? "Rollover" : `Rs ${countFormat.format(prize)}`}</td>
      </tr>`).join("");
    prizeStatus.textContent = `Prize breakdown for ${record.name}, draw ${record.id}.`;
  }

  function showDraw(game, date = records[game][0].date) {
    currentGame = game;
    gameChoices.querySelector(`[value="${game}"]`).checked = true;
    ltDrawResults.setDetail(detail, records[game], date);
    updateDetail();
  }

  gameChoices.addEventListener("change", event => {
    if (event.target.checked) showDraw(event.target.value);
  });

  detail.addEventListener("click", event => {
    if (event.target.closest("[data-draw-previous], [data-draw-next]")) updateDetail();
  });

  detail.addEventListener("change", event => {
    if (event.target.matches("[data-date-value]")) updateDetail();
  });

  latestButton.addEventListener("click", () => {
    showDraw(currentGame);
    heading.focus({ preventScroll: true });
  });

  function updateRange() {
    const dates = historyDates.map(input => input.value);
    rangeLabel.textContent = dates.every(Boolean)
      ? dates.map(value => dateFormat.format(new Date(value))).join(" – ")
      : "Choose date range";
  }

  showDraw(currentGame);
  ltDrawResults.setHistory(history, Object.values(records).flatMap(draws => draws.slice(1)));

  history.addEventListener("change", event => {
    if (event.target.matches("[data-date-value]")) updateRange();
  });

  history.addEventListener("click", event => {
    if (event.target.closest("[data-history-clear]")) updateRange();
    const view = event.target.closest("[data-view-draw]");
    if (!view) return;
    const row = view.closest(".lt-history-card");
    showDraw(row.dataset.game, row.querySelector("time").dateTime);
    document.querySelector("#latest-draw").scrollIntoView();
    heading.focus({ preventScroll: true });
  });
})();
