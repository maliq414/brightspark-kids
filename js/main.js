/*
  main.js: features shared by every page (site name, menu, star counter),
  small helpers for the other scripts, and the activity of the day on Home.
*/
(function () {
  "use strict";

  const { data, storage } = BrightSpark;

  // ---------- Helpers other scripts use ----------

  /*
    Makes an element: el("button", { className: "button" }, "Play").
    Words are always added as plain text, never as HTML, so nothing a child
    types can turn into code on the page.
  */
  function el(tag, properties, ...children) {
    const element = document.createElement(tag);
    Object.assign(element, properties);
    // Not every browser supports the ariaHidden property, so set the attribute too.
    if (properties && properties.ariaHidden) {
      element.setAttribute("aria-hidden", properties.ariaHidden);
    }
    element.append(...children);
    return element;
  }

  // Whole number from low to high, including both ends.
  function randomInt(low, high) {
    return low + Math.floor(Math.random() * (high - low + 1));
  }

  function pick(list) {
    return list[randomInt(0, list.length - 1)];
  }

  // Returns a mixed-up copy and leaves the original list alone.
  function shuffle(list) {
    const copy = [...list];
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = randomInt(0, i);
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  /*
    Fills a container with radio buttons. Each item has an id and a label, and
    can have a swatch (a colour) or a picture (an emoji) to show instead.
    Returns a function that selects an item from code.
  */
  function radioChoices(container, name, items, selected, onChange) {
    const inputs = items.map((item) => {
      const input = el("input", { type: "radio", name, value: item.id });
      input.checked = item.id === selected;
      input.addEventListener("change", () => onChange(item.id));

      const face = el("span", { className: "pick-face" });
      const label = el("label", { className: "pick" }, input, face);
      if (item.swatch || item.picture) {
        // Screen readers still need a name, and a mouse shows it as a tooltip.
        input.setAttribute("aria-label", item.label);
        label.title = item.label;
        label.classList.add(item.swatch ? "pick-swatch" : "pick-picture");
        if (item.swatch) face.style.setProperty("--swatch", item.swatch);
        else face.append(el("span", { ariaHidden: "true" }, item.picture));
      } else {
        face.append(item.label);
      }
      container.append(label);
      return input;
    });
    return (id) => {
      inputs.forEach((input) => { input.checked = input.value === id; });
    };
  }

  /*
    Shows an "Are you sure?" box under a button before doing something that
    is hard to undo. Focus starts on "No", so an accidental press is harmless.
  */
  function askFirst(button, { question, yes, no, onYes }) {
    const row = button.closest(".button-row");
    const old = row.parentElement.querySelector(".ask-first");
    if (old) old.remove();

    const yesButton = el("button", { className: "button", type: "button" }, yes);
    const noButton = el("button", { className: "button button-main", type: "button" }, no);
    const box = el(
      "div",
      { className: "ask-first" },
      el("p", {}, question),
      el("div", { className: "button-row" }, noButton, yesButton)
    );
    box.setAttribute("role", "group");
    box.setAttribute("aria-label", question);

    function close() {
      box.remove();
      button.focus();
    }
    noButton.addEventListener("click", close);
    yesButton.addEventListener("click", () => {
      close();
      onYes();
    });
    box.addEventListener("keydown", (event) => {
      if (event.key === "Escape") close();
    });

    row.after(box);
    noButton.focus();
  }

  // ---------- Questions with answers to choose from (games and stories) ----------

  const PRAISE = ["Well done!", "That’s right!", "You worked it out!"];
  const ENCOURAGE = ["Good try!", "Not yet, but keep going.", "Thanks for having a go."];

  // Code can move the focus here, so screen readers start at the new content.
  function stepHeading(text) {
    return el("h3", { className: "step-heading", tabIndex: -1 }, text);
  }

  /*
    A question looks like this:
    { text, answer, others: [wrong answers], hint, why, picture, pictureLabel }
    The hint appears after a wrong answer. "why" appears after the right one.
    say(text) shows a message, and solved(text) runs once, after the right answer.
    Returns a list of elements to put on the page.
  */
  function makeQuestion(question, say, solved) {
    let tries = 0;
    let finished = false;

    const buttons = shuffle([question.answer, ...question.others]).map((option) => {
      const button = el("button", { className: "answer", type: "button" }, option);
      button.addEventListener("click", () => choose(button, option));
      return button;
    });

    // Words and a symbol are added as well as colour, so colour is never the only sign.
    function mark(button, state, symbol, spoken) {
      button.dataset.state = state;
      button.setAttribute("aria-disabled", "true");
      button.append(
        el("span", { ariaHidden: "true" }, " " + symbol),
        el("span", { className: "visually-hidden" }, ", " + spoken)
      );
    }

    function choose(button, option) {
      if (finished || button.getAttribute("aria-disabled") === "true") return;
      tries += 1;
      if (option !== question.answer) {
        mark(button, "tried", "✗", "already tried");
        say(pick(ENCOURAGE) + " " + question.hint + " Try another answer.");
        return;
      }
      finished = true;
      mark(button, "right", "✓", "right answer");
      buttons.forEach((other) => other.setAttribute("aria-disabled", "true"));
      const praise = tries > 1 ? "You kept trying and got it!" : pick(PRAISE);
      solved(praise + " " + question.why);
    }

    const parts = [stepHeading(question.text)];
    if (question.picture) {
      const picture = el("p", { className: "question-picture" }, question.picture);
      picture.setAttribute("role", "img");
      picture.setAttribute("aria-label", question.pictureLabel);
      parts.push(picture);
    }
    parts.push(el("div", { className: "answers" }, ...buttons));
    return parts;
  }

  // ---------- Badges ----------

  // Compares the saved counts with each badge in data.js.
  function badgeList(progress) {
    const counts = {
      stars: progress.stars,
      daily: progress.dailyDone.length,
      storiesRead: progress.storiesRead.length,
      art: progress.made.drawing + progress.made.pattern,
      ...progress.gamesDone,
      ...progress.made
    };
    return data.badges.map((badge) => {
      const have = Math.min(counts[badge.count] || 0, badge.needed);
      return { badge, have, earned: have === badge.needed };
    });
  }

  const earnedNames = () =>
    badgeList(storage.load()).filter((item) => item.earned).map((item) => item.badge.name);

  // Tells the child about a new badge on whichever page they earned it.
  function watchForBadges() {
    let before = earnedNames();
    const place = el("div", {});
    place.setAttribute("role", "status"); // must exist before its words appear
    document.body.append(place);

    document.addEventListener("progresschange", () => {
      const now = earnedNames();
      const fresh = now.filter((name) => !before.includes(name));
      before = now;
      if (fresh.length === 0) return;
      const close = el("button", { className: "button", type: "button" }, "Close");
      close.addEventListener("click", () => {
        place.replaceChildren();
        document.querySelector("main").focus({ preventScroll: true });
      });
      const words = (fresh.length > 1 ? "New badges: " : "New badge: ") + fresh.join(", ") + "!";
      place.replaceChildren(el("div", { className: "toast" }, el("p", {}, words), close));
    });
  }

  BrightSpark.ui = {
    el,
    randomInt,
    pick,
    shuffle,
    radioChoices,
    askFirst,
    PRAISE,
    ENCOURAGE,
    stepHeading,
    makeQuestion,
    badgeList
  };

  // ---------- Every page ----------

  function showSiteName() {
    document.querySelectorAll("[data-site-name]").forEach((element) => {
      element.textContent = data.siteName;
    });
    // Titles look like "Learn | BrightSpark Kids". Keep the first part only.
    document.title = document.title.split(" | ")[0] + " | " + data.siteName;
  }

  function setUpMenu() {
    const button = document.querySelector(".menu-button");
    const nav = document.querySelector(".site-nav");
    if (!button || !nav) return;

    // CSS only hides the menu once this class exists. If this script ever
    // fails to load, the links simply stay visible.
    document.documentElement.classList.add("js");
    button.hidden = false;

    function setOpen(open) {
      nav.classList.toggle("is-open", open);
      button.setAttribute("aria-expanded", String(open));
    }

    button.addEventListener("click", () => {
      setOpen(button.getAttribute("aria-expanded") !== "true");
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        setOpen(false);
        button.focus();
      }
    });
  }

  function showStars() {
    const stars = storage.load().stars;
    document.querySelectorAll("[data-star-count]").forEach((element) => {
      element.textContent = stars;
    });
    document.querySelectorAll("[data-star-word]").forEach((element) => {
      element.textContent = stars === 1 ? "star" : "stars";
    });
  }

  function showStorageNote() {
    if (storage.isAvailable()) return;
    const note = document.createElement("p");
    note.className = "storage-note wrap";
    note.textContent =
      "You can still play everything! This browser is not saving, so your stars will go when you leave this page.";
    document.querySelector("main").prepend(note);
  }

  // Uses the child's own calendar day, not the time in London (UTC).
  function dayKey(date) {
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return date.getFullYear() + "-" + month + "-" + day;
  }

  function activityFor(date) {
    const dayNumber = Math.floor(
      Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86400000
    );
    return data.activities[dayNumber % data.activities.length];
  }

  function setUpDailyActivity() {
    const section = document.querySelector("#daily");
    if (!section) return;

    const today = new Date();
    const key = dayKey(today);
    const activity = activityFor(today);
    const button = section.querySelector("#daily-done");
    const message = section.querySelector("#daily-message");
    const link = section.querySelector("#daily-link");

    section.querySelector("#daily-emoji").textContent = activity.emoji;
    section.querySelector("#daily-title").textContent = activity.title;

    const steps = activity.steps.map((step) => {
      const item = document.createElement("li");
      item.textContent = step;
      return item;
    });
    section.querySelector("#daily-steps").replaceChildren(...steps);

    link.hidden = !activity.linkHref;
    if (activity.linkHref) {
      link.href = activity.linkHref;
      link.textContent = activity.linkText;
    }

    // aria-disabled keeps the button focusable, so keyboard users
    // do not lose their place after pressing it.
    function markDone() {
      button.textContent = "✓ Done for today";
      button.setAttribute("aria-disabled", "true");
    }

    button.hidden = false;
    if (storage.load().dailyDone.includes(key)) markDone();

    button.addEventListener("click", () => {
      if (button.getAttribute("aria-disabled") === "true") return;
      const earned = storage.finishDaily(key);
      markDone();
      message.textContent = earned
        ? "Well done! You earned 1 star. Come back tomorrow for something new."
        : "You already have today's star. Well done!";
    });
  }

  showSiteName();
  setUpMenu();
  showStars();
  showStorageNote();
  setUpDailyActivity();
  watchForBadges();

  document.addEventListener("progresschange", showStars);
  // Fires when another tab saves, so both tabs show the same number.
  window.addEventListener("storage", showStars);
  // Fires when Back shows a remembered copy of the page with an old number.
  window.addEventListener("pageshow", showStars);
})();
