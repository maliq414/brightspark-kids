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

  /*
    The certificate has an empty line for the name, to fill in by hand on paper.
    The site never asks for a name, so there is nothing private to look after.
  */
  function showCertificate(stars, badges) {
    const ready = badges.length > 0;
    get("#certificate").hidden = !ready;
    get("#print").hidden = !ready || typeof window.print !== "function";
    document.body.classList.toggle("can-print", ready); // see "@media print" in pages.css
    get("#certificate-note").textContent = ready
      ? "Print it, then write your name on the line. No printer? Copy it onto paper and decorate it."
      : "Earn your first badge and your certificate will appear here.";
    get("#certificate-words").textContent =
      `finished activities to earn ${stars} ${stars === 1 ? "star" : "stars"} and ` +
      (badges.length === 1 ? "this badge:" : `these ${badges.length} badges:`);
    get("#certificate-badges").replaceChildren(
      ...badges.map(({ badge }) =>
        el("li", {}, el("span", { ariaHidden: "true" }, badge.picture + " "), badge.name)
      )
    );
  }

  function show() {
    const progress = storage.load();
    const badges = badgeList(progress);
    const earned = badges.filter((item) => item.earned).length;
    showCertificate(progress.stars, badges.filter((item) => item.earned));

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

  get("#print").addEventListener("click", () => window.print());

  show();
  document.addEventListener("progresschange", show);
  window.addEventListener("storage", show);
  window.addEventListener("pageshow", show);
})();
