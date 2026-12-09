(() => {
  const noticeOpeners = new WeakMap();
  const announcement = document.createElement("div");
  announcement.className = "lt-feedback-announcement";
  announcement.setAttribute("role", "status");
  announcement.setAttribute("aria-atomic", "true");
  document.body.append(announcement);

  function showNotice(notice, opener = document.activeElement) {
    if (!notice?.matches(".lt-notice") || !notice.hidden) return;
    noticeOpeners.set(notice, opener);
    notice.hidden = false;
    const title = notice.querySelector(".lt-notice__title")?.textContent.trim();
    const detail = notice.querySelector(".lt-feedback-description")?.textContent.trim();
    announcement.textContent = [title, detail].filter(Boolean).join(". ");
  }

  function hideNotice(notice) {
    if (!notice?.matches(".lt-notice") || notice.hidden) return;
    const opener = noticeOpeners.get(notice);
    const restoreFocus = notice.contains(document.activeElement);
    notice.hidden = true;
    noticeOpeners.delete(notice);
    if (restoreFocus && opener?.isConnected) opener.focus();
  }

  function openDialog(dialog, opener = document.activeElement) {
    if (!dialog?.matches("dialog.lt-feedback-dialog") || dialog.open) return;
    dialog.returnValue = "";
    dialog.showModal();
    dialog.addEventListener("close", () => {
      const active = document.activeElement;
      if (!dialog.open && opener?.isConnected && (active === document.body || dialog.contains(active))) {
        opener.focus();
      }
    }, { once: true });
  }

  document.addEventListener("click", event => {
    const trigger = event.target.closest?.("[data-lt-show-notice], [data-lt-dismiss-notice], [data-lt-open-dialog]");
    if (!trigger || trigger.matches(":disabled, [aria-disabled='true']")) return;
    if (trigger.hasAttribute("data-lt-show-notice")) {
      showNotice(document.getElementById(trigger.dataset.ltShowNotice), trigger);
    } else if (trigger.hasAttribute("data-lt-dismiss-notice")) {
      hideNotice(trigger.closest(".lt-notice"));
    } else {
      openDialog(document.getElementById(trigger.dataset.ltOpenDialog), trigger);
    }
  });

  window.ltFeedback = { showNotice, hideNotice, openDialog };
})();
