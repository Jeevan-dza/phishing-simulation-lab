(function () {
  "use strict";
  if (window.__simInitialized) return;
  window.__simInitialized = true;

  let seconds = 599;
  const timer = document.getElementById("countdown-timer");
  if (timer) {
    setInterval(function () {
      if (seconds > 0) {
        seconds -= 1;
        const m = String(Math.floor(seconds / 60)).padStart(2, "0");
        const s = String(seconds % 60).padStart(2, "0");
        timer.textContent = m + ":" + s;
      }
    }, 1000);
  }

  const emailInput = document.getElementById("claim-email");
  const oauthBtn = document.getElementById("fake-oauth-btn");
  if (oauthBtn && emailInput) {
    oauthBtn.addEventListener("click", function () {
      oauthBtn.setAttribute("data-oauth-clicked", "true");
      emailInput.removeAttribute("readonly");
      emailInput.focus();
    });
  }

  document.querySelectorAll("[data-suspicious-href]").forEach(function (el) {
    el.setAttribute("data-resolved-target", el.getAttribute("data-suspicious-href"));
    el.addEventListener("click", function (e) {
      e.preventDefault();
      if (emailInput) {
        emailInput.removeAttribute("readonly");
        emailInput.focus();
      }
    });
  });

  const toggleBtn = document.getElementById("toggle-pwd");
  const pwdInput = document.getElementById("claim-password");
  if (toggleBtn && pwdInput) {
    toggleBtn.addEventListener("click", function () {
      const isPwd = pwdInput.type === "password";
      pwdInput.type = isPwd ? "text" : "password";
      toggleBtn.textContent = isPwd ? "Hide" : "Show";
    });
  }

  const form = document.getElementById("simulation-claim-form");
  const msg = document.getElementById("intercept-msg");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      form.reset();
      if (msg) msg.hidden = false;
    });
  }
})();