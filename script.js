function showModal(modalEl) {
  if (!modalEl) return;
  modalEl.classList.remove("hidden");
}

function hideModal(modalEl) {
  if (!modalEl) return;
  modalEl.classList.add("hidden");
}

function wireModal(modalEl) {
  if (!modalEl) return;

  modalEl.querySelectorAll("[data-close]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      hideModal(modalEl);
    });
  });

  modalEl.querySelectorAll("[data-no]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      window.location.href = "https://guk.mil.ru/kontrakt";
    });
  });
}

function init() {
  var loveModal1 = document.getElementById("loveModal1");
  var loveModal2 = document.getElementById("loveModal2");

  wireModal(loveModal1);
  wireModal(loveModal2);

  window.setTimeout(function () {
    showModal(loveModal1);
  }, 10000);

  window.setTimeout(function () {
    showModal(loveModal2);
  }, 25000);

  window.__volodyaPopupsReady = true;
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", init);
} else {
  init();
}
