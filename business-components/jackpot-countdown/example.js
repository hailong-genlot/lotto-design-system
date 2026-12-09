(() => {
  const status = document.querySelector("#countdown-status");
  const timers = [...document.querySelectorAll("[data-lt-countdown]")];
  document.querySelector("#start-countdown").addEventListener("click", () => {
    const end = new Date(Date.now() + 10_000).toISOString();
    status.textContent = "两种样例使用同一个演示截止点。";
    timers.forEach(timer => window.ltCountdown.start(timer, end));
  });

  document.addEventListener("lt:countdown-expire", () => {
    if (timers.every(timer => timer.dataset.countdownState === "expired")) {
      status.textContent = "倒计时已归零，并触发到期事件。";
    }
  });
})();
