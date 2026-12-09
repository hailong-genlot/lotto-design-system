(() => {
  const feedback = document.querySelector("#demo-action");
  const results = document.querySelector("#instant-results");
  const interval = document.querySelector("#demo-interval");
  const carousel = document.querySelector("#feature-carousel");

  window.ltGameShelf.setFilters(results, { format: "scratch", band: "standard" });

  function announce(action) {
    feedback.textContent = `已触发示例操作 · ${action}`;
    feedback.focus();
  }

  document.addEventListener("click", event => {
    const link = event.target.closest("a[data-demo-action]");
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    announce(link.dataset.demoAction);
  });

  results.addEventListener("lt:game-more", event => announce(`More options · ${event.detail.gameId}`));

  document.querySelector("#demo-apply").addEventListener("click", () => {
    if (!interval.reportValidity()) return;
    window.ltGameShelf.setAutoplayInterval(carousel, interval.value);
    feedback.textContent = interval.value ? `推荐轮播间隔已设置为 ${interval.value} 毫秒。` : "推荐轮播使用手动切换。";
  });
})();
