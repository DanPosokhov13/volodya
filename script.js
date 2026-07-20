const CLOSE_ATTR = "data-close";

function showModal(modalEl) {
  modalEl.classList.remove("hidden");
}

function hideModal(modalEl) {
  modalEl.classList.add("hidden");
}

function wireModalClose(modalEl) {
  if (!modalEl) return;
  const closeButtons = modalEl.querySelectorAll(`[${CLOSE_ATTR}="${modalEl.id}"]`);
  closeButtons.forEach((btn) => {
    btn.addEventListener("click", () => hideModal(modalEl));
  });
}

function init() {
  const loveModal1 = document.getElementById("loveModal1");
  const loveModal2 = document.getElementById("loveModal2");

  [loveModal1, loveModal2].forEach((el) => wireModalClose(el));

  // Popup #1: after 10 seconds
  window.setTimeout(() => {
    if (loveModal1) showModal(loveModal1);
  }, 10_000);

  // Popup #2: after 25 seconds
  window.setTimeout(() => {
    if (loveModal2) showModal(loveModal2);
  }, 25_000);
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}

