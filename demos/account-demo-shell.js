(() => {
  const wallet = window.ltDemoWallet;
  const get = id => document.getElementById(id);
  const navigation = get("account-navigation");
  const page = document.body.dataset.accountPage;
  const onOverview = page === "overview";
  const current = key => key === page ? ' aria-current="page"' : "";

  get("account-header").innerHTML = `
    <div class="wallet-shell wallet-header__inner account-shell">
      <a class="lt-system-nav__logo" href="./index.html" aria-label="iLottery demo home">
        <img src="../assets/navigation/lotto-wordmark.svg" width="97" height="30" alt="">
      </a>
      <div class="account-header__actions">
        <span class="account-demo-note">Demo account</span>
        <button class="lt-button lt-button--icon lt-button--plain account-icon-button" type="button" aria-label="Notifications" data-account-dialog="notifications">
          <img class="lt-button__icon" src="../icons/bell.svg" width="20" height="20" alt="">
        </button>
        <button class="lt-button lt-button--icon lt-button--plain account-icon-button account-menu-toggle" type="button" id="account-menu-toggle"
          aria-label="Account menu" aria-controls="account-navigation" aria-expanded="false">
          <img class="lt-button__icon" src="../icons/app-grid.svg" width="20" height="20" alt="">
        </button>
      </div>
    </div>
  `;
  navigation.innerHTML = `
      <div class="lt-account-nav__profile">
        <span class="lt-avatar lt-avatar--image" aria-hidden="true"><img class="lt-avatar__image" src="../assets/avatars/short-hair.png" width="48" height="48" alt=""></span>
        <div class="account-identity">
          <strong class="lt-account-nav__identity">Anishta R.</strong>
          <span><img src="../assets/navigation/verified.svg" width="14" height="14" alt=""> Verified account</span>
        </div>
      </div>
      <div class="lt-account-nav__items">
        <a class="lt-account-nav__item" href="${onOverview ? "#overview" : "./account-demo.html"}"${current("overview")}><img src="../icons/home.svg" width="20" height="20" alt=""> Overview</a>
        <a class="lt-account-nav__item" href="./wallet-demo.html"><img src="../icons/wallet.svg" width="20" height="20" alt=""> Wallet</a>
        <a class="lt-account-nav__item" href="${onOverview ? "#tickets" : "./account-demo.html#tickets"}"><img src="../icons/lottery-ticket.svg" width="20" height="20" alt=""> My tickets</a>
        <a class="lt-account-nav__item" href="./transactions-demo.html"${current("transactions")}><img src="../icons/transaction-history.svg" width="20" height="20" alt=""> Transactions</a>
        <button class="lt-account-nav__item" type="button" data-account-dialog="payments"><img src="../icons/credit-card.svg" width="20" height="20" alt=""> Payment methods</button>
        <button class="lt-account-nav__item account-profile-link" type="button" data-account-dialog="profile"><img src="../icons/profile.svg" width="20" height="20" alt=""> Profile</button>
      </div>
  `;
  get("account-dialog-slot").innerHTML = `
  <dialog class="lt-feedback-dialog lt-modal" id="account-dialog" aria-labelledby="account-dialog-title">
    <form class="lt-modal__layout" method="dialog">
      <header class="lt-modal__header">
        <img class="lt-feedback-icon" id="account-dialog-icon" src="../icons/profile.svg" width="24" height="24" alt="">
        <h2 class="lt-modal__title" id="account-dialog-title"></h2>
      </header>
      <div class="account-dialog-body" id="account-dialog-body"></div>
      <footer class="lt-feedback-actions">
        <button class="lt-button lt-button--outline lt-button--medium" type="submit" autofocus><span class="lt-button__label">Close</span></button>
      </footer>
    </form>
  </dialog>
  `;

  const menuToggle = get("account-menu-toggle");
  const dialog = get("account-dialog");
  const icon = (name, size) => `<img src="../icons/${name}.svg" width="${size}" height="${size}" alt="">`;
  const receiptUrl = id => `./transactions-demo.html?transaction=${encodeURIComponent(id)}`;
  const summary = (rows, total) => `<dl class="wallet-summary">${rows.map(([label, value]) =>
    `<div><dt>${label}</dt><dd>${value}</dd></div>`).join("")}
    ${total ? `<div class="wallet-summary__total"><dt>${total[0]}</dt><dd>${total[1]}</dd></div>` : ""}
  </dl>`;

  function setMenu(open) {
    menuToggle.setAttribute("aria-expanded", String(open));
    navigation.toggleAttribute("data-open", open);
  }

  function openDialog(title, glyph, content, trigger) {
    const inMobileMenu = navigation.hasAttribute("data-open") && navigation.contains(trigger);
    const opener = inMobileMenu ? menuToggle : trigger;
    setMenu(false);
    if (inMobileMenu) opener.focus();
    get("account-dialog-title").textContent = title;
    get("account-dialog-icon").src = `../icons/${glyph}.svg`;
    get("account-dialog-body").innerHTML = content;
    window.ltFeedback.openDialog(dialog, opener);
  }

  function showDetails(trigger) {
    const target = trigger.dataset.accountDialog;
    if (target === "payments") {
      const { deposit, withdraw } = wallet.methods;
      const saved = [deposit[0], withdraw[0], deposit[1]];
      openDialog("Payment methods", "credit-card", summary(saved.map(method => [method.name, method.account])), trigger);
    } else if (target === "profile") {
      openDialog("Profile", "profile", summary([
        ["Name", "Anishta R."],
        ["Email", "an••••@example.com"],
        ["Identity", '<span class="lt-tag lt-tag--success">Verified</span>']
      ]), trigger);
    } else if (target === "notifications") {
      const pending = wallet.read().transactions.find(transaction => transaction.status === "pending");
      openDialog("Notifications", "bell", pending
        ? `<div><h3>Withdrawal processing</h3><p class="wallet-muted">Your withdrawal of ${wallet.money(pending.amount)} is being processed.</p>
          <a class="account-inline-link" href="${receiptUrl(pending.id)}">View transaction ${icon("arrow-right", 16)}</a></div>`
        : '<p class="wallet-muted">You’re up to date.</p>', trigger);
    }
  }

  menuToggle.addEventListener("click", () => setMenu(!navigation.hasAttribute("data-open")));
  document.addEventListener("click", event => {
    const trigger = event.target.closest("[data-account-dialog]");
    if (trigger) {
      showDetails(trigger);
    } else if (event.target.closest("#account-navigation a") || !event.target.closest("#account-navigation, #account-menu-toggle")) {
      setMenu(false);
    }
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && navigation.hasAttribute("data-open")) {
      setMenu(false);
      menuToggle.focus();
    }
  });

  window.ltDemoAccount = { openDialog, receiptUrl, summary };
})();
