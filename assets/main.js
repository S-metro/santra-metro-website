(function () {
  "use strict";

  // 1. Mobile Navigation Drawer Toggle
  var menuToggle = document.querySelector("[data-menu-toggle]");
  var mobileNav = document.querySelector("[data-mobile-nav]");

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener("click", function () {
      var isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
      menuToggle.setAttribute("aria-expanded", String(!isExpanded));
      mobileNav.hidden = isExpanded;
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !mobileNav.hidden) {
        menuToggle.setAttribute("aria-expanded", "false");
        mobileNav.hidden = true;
        menuToggle.focus();
      }
    });
  }

  // 2. Google Play Placeholder Notice (prevents dead clicks before Play Store launch)
  var playLinks = document.querySelectorAll("[data-play-placeholder]");
  var playFeedback = document.querySelector("[data-play-feedback]");

  playLinks.forEach(function (link) {
    link.addEventListener("click", function (event) {
      event.preventDefault();
      if (playFeedback) {
        playFeedback.hidden = false;
        playFeedback.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    });
  });

  // 3. Support Page: Client-Side Issue Summary Builder & Clipboard Helper
  var issueForm = document.querySelector("[data-issue-form]");
  var summaryBox = document.querySelector("[data-issue-summary-box]");
  var summaryPre = document.querySelector("[data-issue-summary-pre]");
  var copySummaryBtn = document.querySelector("[data-copy-summary]");
  var copyFeedback = document.querySelector("[data-copy-feedback]");

  if (issueForm && summaryBox && summaryPre) {
    issueForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var device = (issueForm.querySelector("#device-model").value || "").trim();
      var androidVer = (issueForm.querySelector("#android-version").value || "").trim();
      var appVer = (issueForm.querySelector("#app-version").value || "").trim();
      var details = (issueForm.querySelector("#issue-details").value || "").trim();

      var lines = [
        "App: Santra Metro - Indicator (Android)",
        "Device Model: " + (device || "[Not specified]"),
        "Android Version: " + (androidVer || "[Not specified]"),
        "App Version: " + (appVer || "[Not specified]"),
        "Issue Description:",
        details || "[Describe what happened and steps to reproduce]"
      ];

      summaryPre.textContent = lines.join("\n");
      summaryBox.hidden = false;
      if (copyFeedback) {
        copyFeedback.hidden = true;
      }
    });
  }

  if (copySummaryBtn && summaryPre) {
    copySummaryBtn.addEventListener("click", function () {
      var text = summaryPre.textContent || "";
      if (!text) return;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(function () {
          if (copyFeedback) copyFeedback.hidden = false;
        }).catch(function () {
          if (copyFeedback) {
            copyFeedback.textContent = "Select and copy the summary text above into your email.";
            copyFeedback.hidden = false;
          }
        });
      } else if (copyFeedback) {
        copyFeedback.textContent = "Select and copy the summary text above into your email.";
        copyFeedback.hidden = false;
      }
    });
  }
})();
