(() => {
  const svgNamespace = "http://www.w3.org/2000/svg";
  const inks = {
    action: "--lt-color-action-primary-default",
    inverse: "--lt-color-text-inverse",
    hover: "--lt-color-action-primary-hover",
    text: "--lt-color-text-primary",
    secondary: "--lt-color-text-secondary",
    info: "--lt-color-feedback-info-foreground",
    warning: "--lt-color-feedback-warning-foreground",
    disabled: "--lt-color-text-disabled"
  };

  // SVG filters tint the existing img assets, including on file:// pages.
  const filters = document.createElementNS(svgNamespace, "svg");
  filters.setAttribute("width", "0");
  filters.setAttribute("height", "0");
  filters.setAttribute("aria-hidden", "true");
  filters.style.position = "absolute";

  for (const [name, token] of Object.entries(inks)) {
    const filter = document.createElementNS(svgNamespace, "filter");
    filter.id = `lt-button-ink-${name}`;
    filter.setAttribute("color-interpolation-filters", "sRGB");
    const color = document.createElementNS(svgNamespace, "feFlood");
    color.setAttribute("class", "lt-button-icon-ink");
    color.style.floodColor = `var(${token})`;
    const shape = document.createElementNS(svgNamespace, "feComposite");
    shape.setAttribute("in2", "SourceAlpha");
    shape.setAttribute("operator", "in");
    filter.append(color, shape);
    filters.append(filter);
  }
  document.body.prepend(filters);

  const beforeLoading = new WeakMap();

  function setLoading(control, loading) {
    if (!control.matches("button.lt-button, a.lt-button")) {
      throw new TypeError("Expected a button.lt-button or a.lt-button");
    }

    if (loading) {
      if (!beforeLoading.has(control)) {
        const attributes = control.matches("a[href]")
          ? ["aria-disabled", "href", "role", "tabindex"]
          : ["aria-disabled"];
        beforeLoading.set(control, attributes.map(name => [name, control.getAttribute(name)]));

        if (control.matches("a[href]")) {
          control.setAttribute("role", "link");
          if (!control.hasAttribute("tabindex")) control.tabIndex = 0;
          control.removeAttribute("href");
        }
      }

      control.setAttribute("aria-busy", "true");
      control.setAttribute("aria-disabled", "true");
      return;
    }

    control.removeAttribute("aria-busy");
    for (const [name, value] of beforeLoading.get(control) ?? []) {
      if (value === null) control.removeAttribute(name);
      else control.setAttribute(name, value);
    }
    beforeLoading.delete(control);
  }

  function blockInactiveClick(event) {
    const button = event.target.closest?.(".lt-button");
    if (button?.matches(":disabled, [aria-disabled='true'], [aria-busy='true']")) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }

  document.addEventListener("click", blockInactiveClick, true);
  document.addEventListener("auxclick", blockInactiveClick, true);
  window.ltButtons = { setLoading };
})();
