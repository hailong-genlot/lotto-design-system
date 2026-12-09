(() => {
  const iconNames = `
    amount app-grid arrow-right bank bell bookmark calendar cash check chevron-down
    chevron-left chevron-right chevron-up close coins copy coupon credit-card
    daily-check-in deposit dice discount error eye eye-off filter fingerprint game gift globe headset
    heart help home hot info key loader lock log-in log-out lottery-ticket lucky medal
    membership message minus more plus prize profile random-dice redeemed-coupon refresh
    search security-check settings share sort surprise tag tags target transaction-details
    transaction-history transfer trash trophy user-plus users wallet warning withdraw
  `.trim().split(/\s+/);
  const root = getComputedStyle(document.documentElement);
  const names = Array.from(root).filter(name => name.startsWith("--lt-")).sort(
    (a, b) => a.localeCompare(b, "en", { numeric: true })
  );
  const valueOf = name => root.getPropertyValue(name).trim();
  const colorGroups = {
    "action-colors": ["操作", [
      ["action-primary-default", "主要/默认"],
      ["action-primary-hover", "主要/悬停"],
      ["action-primary-pressed", "主要/按下"],
      ["action-primary-disabled", "主要/禁用"],
      ["action-subtle-default", "弱操作/默认"]
    ]],
    "text-colors": ["文字", [
      ["text-primary", "主要"],
      ["text-secondary", "次要"],
      ["text-muted", "辅助"],
      ["text-inverse", "反色"],
      ["text-disabled", "禁用"]
    ]],
    "surface-colors": ["表面", [
      ["surface-page", "页面"],
      ["surface-default", "默认"],
      ["surface-muted", "弱化"],
      ["surface-hover", "悬停"],
      ["surface-selected", "选中"],
      ["surface-disabled", "禁用"]
    ]],
    "border-colors": ["边框", [
      ["border-default", "默认"],
      ["border-muted", "弱化"],
      ["border-focus", "聚焦"]
    ]],
    "mask-colors": ["遮罩", [
      ["mask-dark", "深色"],
      ["mask-light", "浅色"]
    ]],
    "feedback-colors": ["功能色", [
      ["feedback-info-background", "信息/背景"],
      ["feedback-info-foreground", "信息/前景"],
      ["feedback-success-background", "成功/背景"],
      ["feedback-success-foreground", "成功/前景"],
      ["feedback-warning-background", "警告/背景"],
      ["feedback-warning-foreground", "警告/前景"],
      ["feedback-error-background", "错误/背景"],
      ["feedback-error-foreground", "错误/前景"]
    ]],
    "game-colors": ["游戏", [
      ["game-lotto-and-plus-ticket-background", "Lotto&plus/选号/注单底色"],
      ["game-lotto-and-plus-number-text", "Lotto&plus/选号/号码文字"]
    ]],
    "brand-colors": ["业务组件", [
      ["brand-primary", "品牌主色"],
      ["text-brand", "品牌文字"],
      ["brand-primary-light", "品牌浅表面"],
      ["brand-highlight", "品牌强调"],
      ["game-hot-picks-promo", "Hot Picks/推广背景"]
    ]]
  };
  // Same-size styles follow the order in the Figma typography overview.
  const headingStyles = ["Hero", "H1", "H2", "H3", "H4", "H5", "H6", "H7"].map(label => ({
    name: `--lt-font-heading-${label.toLowerCase()}`,
    label: `标题/${label}`
  }));
  const bodyStyles = [
    ["large", "大号"],
    ["medium-emphasis", "中号-强调"],
    ["medium", "中号"],
    ["default-emphasis", "默认-强调"],
    ["default", "默认"],
    ["small-emphasis", "小号-强调"],
    ["small", "小号"],
    ["caption-emphasis", "辅助-强调"],
    ["caption", "辅助"],
    ["extra-small", "超小"]
  ].map(([key, label]) => ({ name: `--lt-font-body-${key}`, label: `正文/${label}` }));

  function item(className, tag, label) {
    const row = document.createElement("li");
    row.className = className;
    const title = document.createElement(tag);
    title.textContent = label;
    row.append(title);
    return row;
  }

  function renderTokens(id, tokens, sample) {
    const rows = tokens.map(({ name, label }) => {
      const row = item("token-item", "code", name);
      row.dataset.token = name;
      if (label) {
        const title = document.createElement("span");
        title.className = "token-style-name";
        title.textContent = label;
        row.prepend(title);
      }
      const value = document.createElement("span");
      value.className = "token-value";
      value.textContent = valueOf(name) || "CSS 值缺失";
      row.append(value);

      if (sample) {
        const drawing = document.createElement("span");
        drawing.className = `token-sample--${sample}`;
        drawing.style.setProperty("--sample-token", `var(${name})`);
        if (sample === "font") {
          drawing.lang = "en";
          drawing.textContent = "iLottery 0123";
        } else drawing.setAttribute("aria-hidden", "true");
        row.prepend(drawing);
      }
      return row;
    });
    document.getElementById(id).append(...rows);
  }

  const colorTokens = Object.entries(colorGroups).flatMap(([id, [category, styles]]) => {
    const group = styles.map(([key, label]) => ({ name: `--lt-color-${key}`, label: `颜色/${category}/${label}` }));
    renderTokens(id, group, "color");
    return group;
  });
  const matching = pattern => names.filter(name => pattern.test(name)).map(name => ({ name }));
  renderTokens("heading-styles", headingStyles, "font");
  renderTokens("body-styles", bodyStyles, "font");
  renderTokens("data-styles", [{ name: "--lt-font-data-extra-large", label: "数据/特大" }], "font");
  renderTokens("font-values", matching(/^--lt-(font-(family|size|weight)-|line-height-)/));
  renderTokens("space-values", matching(/^--lt-space-/), "space");
  renderTokens("radius-values", matching(/^--lt-radius-/), "radius");
  renderTokens("shadow-values", matching(/^--lt-shadow-/), "shadow");

  const iconRows = iconNames.map(name => {
    const row = item("token-item token-item--icon", "code", `${name}.svg`);
    const icon = document.createElement("img");
    icon.src = `../icons/${name}.svg`;
    icon.width = icon.height = 24;
    icon.alt = "";
    row.prepend(icon);
    return row;
  });
  document.getElementById("icon-values").append(...iconRows);

  document.getElementById("catalogue-count").textContent = names.length
    ? `${colorTokens.length} 个 Figma 颜色样式 · ${iconNames.length} 个 SVG 图标`
    : "未读取到 Token，请检查 tokens.css 是否已加载。";

  const result = document.getElementById("result");
  async function verifyTokens() {
    const probe = document.getElementById("token-test-probe");
    const style = getComputedStyle(probe);
    const icons = iconRows.map(row => row.querySelector("img"));
    const [fonts] = await Promise.all([
      document.fonts.load("700 18px Montserrat", "Search"),
      ...icons.map(icon => icon.decode().catch(() => {}))
    ]);

    const checks = {
      "基础颜色": valueOf("--lt-palette-gray-800") === "#2E2E2E",
      "颜色样式": colorTokens.every(({name}) => valueOf(name)) && style.color === "rgb(46, 46, 46)" &&
        style.backgroundColor === "rgb(255, 255, 255)" && style.borderColor === "rgb(203, 213, 225)",
      "间距和圆角": style.paddingTop === "16px" && style.gap === "8px" && style.borderTopLeftRadius === "8px",
      "文字样式": [...headingStyles, ...bodyStyles].every(({ name }) => valueOf(name)) &&
        style.fontFamily.includes("Montserrat") && style.fontSize === "18px" &&
        style.lineHeight === "26px" && style.fontWeight === "700",
      "效果样式": style.boxShadow !== "none",
      "本地字体": fonts.some(font => font.status === "loaded"),
      "SVG 图标": icons.every(icon => icon.naturalWidth === 24 && icon.naturalHeight === 24)
    };

    const failures = Object.keys(checks).filter(name => !checks[name]);
    result.dataset.status = failures.length ? "fail" : "pass";
    result.textContent = failures.length
      ? `加载检查失败（${failures.join("、")}）`
      : `${Object.keys(checks).length} 项加载检查通过`;
  }

  verifyTokens().catch(error => {
    result.dataset.status = "fail";
    result.textContent = `检查出错（${error.message}）`;
  });
})();
