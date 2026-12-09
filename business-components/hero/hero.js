(() => {
  const instances = new WeakSet();

  function init(root = document) {
    const selector = "[data-lt-home-hero]";
    const heroes = root.matches?.(selector) ? [root] : root.querySelectorAll(selector);

    for (const hero of heroes) {
      const toggle = hero.querySelector("[data-hero-autoplay]");
      const interval = Number(hero.dataset.autoplayMs);
      const count = hero.querySelectorAll("[data-carousel-slide]").length;
      if (instances.has(hero) || hero.dataset.controls === "false" || !toggle || count < 2) continue;
      if (!Number.isInteger(interval) || interval <= 0 || interval > 2_147_483_647) continue;

      let paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      let timer;
      function sync() {
        clearInterval(timer);
        toggle.dataset.paused = String(paused);
        toggle.setAttribute("aria-label", paused ? "Start autoplay" : "Pause autoplay");
        if (paused || hero.contains(document.activeElement) || hero.matches(":hover") || document.hidden) return;
        timer = setInterval(() => {
          if (!hero.isConnected) { clearInterval(timer); return; }
          window.ltDisplay.setCarouselSlide(hero, Number(hero.dataset.slide) % count + 1, { announce: false });
        }, interval);
      }

      toggle.hidden = false;
      toggle.addEventListener("click", () => { paused = !paused; sync(); });
      for (const event of ["pointerenter", "pointerleave", "focusin"]) hero.addEventListener(event, sync);
      hero.addEventListener("focusout", () => queueMicrotask(sync));
      document.addEventListener("visibilitychange", sync);
      instances.add(hero);
      sync();
    }
  }

  window.ltHomeHero = { init };
  init();
})();
