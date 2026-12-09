(() => {
  const carousels = new WeakMap();
  const avatars = new WeakSet();

  // Retint the existing list SVGs to their local Figma stroke color.
  document.body.insertAdjacentHTML("beforeend", `<svg width="0" height="0" aria-hidden="true" style="position:absolute" xmlns="http://www.w3.org/2000/svg">
    <filter id="lt-display-ink-list" color-interpolation-filters="sRGB">
      <feFlood flood-color="#00205B"/><feComposite in2="SourceAlpha" operator="in"/>
    </filter>
  </svg>`);

  function initAvatar(avatar) {
    if (avatars.has(avatar)) return;
    const image = avatar.querySelector(".lt-avatar__image");
    const fallback = avatar.querySelector("[data-avatar-fallback]");
    if (!image || !fallback) return;
    function showFallback(visible) {
      image.hidden = visible;
      fallback.hidden = !visible;
    }
    image.addEventListener("load", () => showFallback(false));
    image.addEventListener("error", () => showFallback(true));
    if (image.complete) showFallback(image.naturalWidth === 0);
    avatars.add(avatar);
  }

  function initCarousel(root) {
    if (carousels.has(root)) return;
    const slides = [...root.querySelectorAll("[data-carousel-slide]")];
    if (!slides.length) return;
    const points = [...root.querySelectorAll("[data-slide-to]")];
    const loading = root.querySelector("[data-carousel-loading]");
    const status = root.querySelector("[data-carousel-status]");
    const controls = root.querySelectorAll("[data-carousel-controls]");
    const initial = Number(root.dataset.slide);
    let index = Number.isInteger(initial) && initial >= 1 && initial <= slides.length ? initial - 1 : 0;
    let busy = root.dataset.state === "loading";

    function render(announce = false) {
      root.dataset.slide = String(index + 1);
      root.dataset.state = busy ? "loading" : "default";
      root.setAttribute("aria-busy", String(busy));
      slides.forEach((slide, i) => { slide.hidden = busy || i !== index; });
      points.forEach(button => {
        if (Number(button.dataset.slideTo) === index + 1) button.setAttribute("aria-current", "true");
        else button.removeAttribute("aria-current");
      });
      for (const group of controls) group.hidden = busy || slides.length < 2;
      if (loading) loading.hidden = !busy;
      if (status && announce && !busy) status.textContent = `第 ${index + 1} 张，共 ${slides.length} 张`;
    }

    function go(position, { announce = true } = {}) {
      if (!Number.isInteger(position) || position < 1 || position > slides.length || position === index + 1) return;
      index = position - 1;
      render(announce);
    }

    function step(direction) {
      if (!busy && root.dataset.controls !== "false") go((index + direction + slides.length) % slides.length + 1);
    }

    root.addEventListener("click", event => {
      if (busy || root.dataset.controls === "false") return;
      const target = event.target.closest("[data-slide-step], [data-slide-to]");
      if (!target || target.closest("[data-lt-carousel]") !== root) return;
      if (target.hasAttribute("data-slide-step")) step(Number(target.dataset.slideStep));
      else go(Number(target.dataset.slideTo));
    });
    root.addEventListener("keydown", event => {
      if (busy || root.dataset.controls === "false" || !event.target.closest("[data-carousel-controls]")) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      step(event.key === "ArrowLeft" ? -1 : 1);
    });
    carousels.set(root, {
      go,
      setLoading(value) {
        busy = Boolean(value);
        render(true);
      }
    });
    render();
  }

  function init(root = document) {
    for (const [selector, setup] of [["[data-lt-avatar]", initAvatar], ["[data-lt-carousel]", initCarousel]]) {
      if (root.matches?.(selector)) setup(root);
      root.querySelectorAll(selector).forEach(setup);
    }
  }

  document.addEventListener("click", event => {
    const button = event.target.closest?.("[data-tag-remove]");
    const tag = button?.closest(".lt-tag");
    if (!tag || !tag.dispatchEvent(new CustomEvent("lt:tag-dismiss", { bubbles: true, cancelable: true }))) return;
    const restoreFocus = tag.contains(document.activeElement);
    tag.hidden = true;
    if (restoreFocus) {
      const group = tag.parentElement;
      (group?.querySelector(".lt-tag:not([hidden]) [data-tag-remove]") || group)?.focus();
    }
  });

  window.ltDisplay = {
    init,
    setCarouselSlide(root, position, options) { carousels.get(root)?.go(position, options); },
    setCarouselLoading(root, loading) { carousels.get(root)?.setLoading(loading); }
  };
  init();
})();
