/*
  progress.js: the "My stars" page.
  Badges are worked out from the saved counts each time, not saved themselves.
  So a new badge added to data.js works at once, even for old progress.
*/
(function () {
  "use strict";

  const { storage } = BrightSpark;
  const { el, askFirst, badgeList } = BrightSpark.ui;

  const get = (selector) => document.querySelector(selector);

  function badgeItem({ badge, have, earned }) {
    return el(
      "li",
      { className: earned ? "badge is-earned" : "badge" },
      el("span", { className: "badge-picture", ariaHidden: "true" }, badge.picture),
      el(
        "div",
        {},
        el("h3", {}, badge.name),
        el("p", {}, badge.how),
        // Words as well as colour show which badges are earned.
        el("p", { className: "badge-state" }, earned ? "✓ Earned" : `${have} of ${badge.needed}`)
      )
    );
  }

  function show() {
    const progress = storage.load();
    const badges = badgeList(progress);
    const earned = badges.filter((item) => item.earned).length;

    get("#badge-count").textContent = `You have ${earned} of ${badges.length} badges.`;
    get("#badges").replaceChildren(...badges.map(badgeItem));
    get("#star-cheer").textContent =
      progress.stars === 0
        ? "Finish a game, a story or a picture to earn your first star."
        : "Every star is something you finished. Well done!";
  }

  const resetButton = get("#reset");
  resetButton.addEventListener("click", () => {
    askFirst(resetButton, {
      question:
        "Remove all stars, badges, saved stories and choices from this device? You cannot get them back.",
      yes: "Yes, remove everything",
      no: "No, keep everything",
      onYes: () => {
        storage.reset();
        get("#reset-message").textContent = "Everything has been removed. Ready for a fresh start!";
      }
    });
  });

  show();
  document.addEventListener("progresschange", show);
  window.addEventListener("storage", show);
  window.addEventListener("pageshow", show);
})();
