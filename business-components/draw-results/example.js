(() => {
  const results = window.ltDrawResults;
  const brands = {
    loto: { name: "Loto", logo: "../../assets/draw-results/loto-results.svg" },
    "loto-plus": { name: "Loto Plus", logo: "../../assets/game-shelf/loto-plus.svg" },
    "loto-vert": { name: "Loto Vert", logo: "../../assets/game-shelf/loto-vert.svg" }
  };
  const specimens = [
    ["2026-08-26", ["02", "09", "16", "22", "26", "38"]],
    ["2026-08-22", ["05", "08", "19", "27", "33", "36"]],
    ["2026-08-19", ["03", "10", "14", "24", "29", "37"]],
    ["2026-07-29", ["02", "09", "16", "23", "28", "35"]],
    ["2026-07-25", ["04", "11", "18", "22", "30", "39"]]
  ].map(([date, numbers]) => ({ date, numbers, game: "loto", name: "Loto" }));

  // Replay the design's number sets on synthetic dates to exercise all ten pages.
  const fixtures = Array.from({ length: 45 }, (_, index) => {
    const game = Object.keys(brands)[index % 3];
    return {
      date: new Date(Date.UTC(2026, 6, 21 - 3 * index)).toISOString().slice(0, 10),
      numbers: specimens[index % specimens.length].numbers,
      game,
      name: brands[game].name,
      logo: game === "loto" ? undefined : brands[game].logo
    };
  });

  const detail = document.querySelector("[data-draw-detail]");
  results.setDetail(detail, [
    { id: "3206", date: "2026-08-29", numbers: ["02", "03", "22", "29", "32", "36"] },
    ...specimens.map((record, index) => ({ ...record, id: String(3205 - index) }))
  ]);

  const history = document.querySelector("[data-draw-history]");
  results.setHistory(history, [...specimens, ...fixtures]);
  document.querySelector("[data-single-history-card]").append(
    results.createHistoryCard(history.querySelector("template[data-history-row]"), specimens[0])
  );

  const summary = document.querySelector("[data-draw-summary]");
  const latest = {
    loto: { id: "2468", date: "2024-08-23", numbers: [7, 12, 25, 29, 33, 40] },
    "loto-plus": { id: "Demo 2", date: "2024-08-21", numbers: specimens[1].numbers },
    "loto-vert": { id: "Demo 3", date: "2024-08-20", numbers: specimens[2].numbers }
  };
  for (const [game, record] of Object.entries(latest)) {
    Object.assign(record, brands[game], { checkHref: "#example-status", detailsHref: "#example-status" });
  }
  results.setSummary(summary, latest);

  const badge = document.querySelector(".lt-powerball-result__badge");
  document.querySelector("#powerball-badge-visible").addEventListener("change", event => {
    badge.hidden = !event.target.checked;
  });

  const status = document.querySelector("#example-status");
  document.addEventListener("click", event => {
    const link = event.target.closest("[data-example-action]");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const game = summary.contains(link) ? brands[summary.querySelector("[data-summary-choice]:checked").value].name : "Powerball";
    status.textContent = `已触发示例入口 · ${game} · ${link.textContent.trim()}`;
    status.focus();
  });
})();
