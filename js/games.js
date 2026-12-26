/*
  games.js: the five learning games on learn.html.

  How it fits together:
  - The address decides what is showing: learn.html#maths opens Maths Quest.
    That makes the phone's Back button return to the list of games.
  - runSteps() handles everything the games share: counting questions,
    the Next button and the star at the end.
  - Each game only has to draw one step and say when it has been solved.
  There are no timers anywhere, so children can think for as long as they like.
*/
(function () {
  "use strict";

  const { data, storage } = BrightSpark;
  const { el, shuffle, pick, randomInt, radioChoices, stepHeading, makeQuestion } = BrightSpark.ui;
  const { PRAISE, ENCOURAGE } = BrightSpark.ui;

  const menu = document.querySelector("#games");
  const panel = document.querySelector("#game-panel");
  const title = document.querySelector("#game-title");
  const counter = document.querySelector("#game-counter");
  const stage = document.querySelector("#game-stage");
  const message = document.querySelector("#game-message");
  const actions = document.querySelector("#game-actions");

  const QUESTIONS_PER_ROUND = 5;
  const WORDS_PER_ROUND = 4;
  const STALLS_PER_ROUND = 4;
  const MOST_NOTES = 20; // enough to pay any price, even with small notes

  let level = data.levels[0].id;
  let currentGame = null;

  // ---------- Shared by every game ----------

  function say(text) {
    message.textContent = text;
    if (text) message.scrollIntoView({ block: "nearest" });
  }

  // Moves keyboard and screen reader users to the new content.
  function focusHeading() {
    const heading = stage.querySelector("[tabindex='-1']");
    if (heading) heading.focus();
  }

  function runSteps(gameId, items, drawStep) {
    let index = 0;

    function show() {
      counter.textContent = items.length > 1 ? (index + 1) + " of " + items.length : "";
      actions.replaceChildren();
      say("");
      stage.replaceChildren();
      drawStep(items[index], solved);
      focusHeading();
    }

    function solved(text) {
      say(text);
      const last = index === items.length - 1;
      const next = el(
        "button",
        { className: "button button-main", type: "button" },
        last ? "Finish and get my star" : "Next"
      );
      next.addEventListener("click", () => {
        if (last) {
          finishRound(gameId);
        } else {
          index += 1;
          show();
        }
      });
      actions.replaceChildren(next);
      next.scrollIntoView({ block: "nearest" });
    }

    show();
  }

  function finishRound(gameId) {
    storage.finishGame(gameId);
    counter.textContent = "";
    say("");
    stage.replaceChildren(
      el("p", { className: "finish-star", ariaHidden: "true" }, "★"),
      stepHeading("You finished! You earned 1 star."),
      el("p", {}, el("strong", {}, "Now make your own: "), data.games[gameId].makeYourOwn)
    );
    const again = el("button", { className: "button button-main", type: "button" }, "Play again");
    again.addEventListener("click", () => GAMES[gameId]());
    actions.replaceChildren(
      again,
      el("a", { className: "button", href: "#games" }, "Choose another game")
    );
    focusHeading();
  }

  function drawQuestion(question, solved) {
    stage.append(...makeQuestion(question, say, solved));
  }

  // ---------- Maths Quest ----------

  const naira = (amount) => "₦" + amount.toLocaleString("en-NG");

  /*
    Builds the wrong answers. "likely" holds mistakes children often make,
    such as adding when they should multiply. Nearby numbers fill any gaps.
  */
  function maths(text, answer, hint, why, { likely = [], step = 1, format = String, ...extra } = {}) {
    const others = [];
    const nearby = shuffle([answer + step, answer - step, answer + 2 * step, answer - 2 * step]);
    [...likely, ...nearby, answer + 3 * step].forEach((number) => {
      const usable = number >= 0 && number !== answer && !others.includes(number);
      if (usable && others.length < 3) others.push(number);
    });
    return { text, answer: format(answer), others: others.map(format), hint, why, ...extra };
  }

  const MATHS_MAKERS = {
    "5-7": [
      function countFruit() {
        const a = randomInt(2, 5);
        const b = randomInt(2, 5);
        return maths(
          "How many oranges are there altogether?",
          a + b,
          "Point to each orange and count slowly.",
          `${a} + ${b} = ${a + b}.`,
          {
            picture: "🍊".repeat(a) + " + " + "🍊".repeat(b),
            pictureLabel: `${a} oranges and ${b} more oranges`
          }
        );
      },
      function add() {
        const a = randomInt(2, 10);
        const b = randomInt(1, 9);
        return maths(
          `What is ${a} + ${b}?`,
          a + b,
          `Start at ${a}, then count on ${b} more.`,
          `${a} + ${b} = ${a + b}.`
        );
      },
      function takeAway() {
        const a = randomInt(5, 12);
        const b = randomInt(1, 4);
        return maths(
          `What is ${a} − ${b}?`,
          a - b,
          `Start at ${a}, then count back ${b}.`,
          `${a} − ${b} = ${a - b}.`
        );
      },
      function nextNumber() {
        const a = randomInt(5, 48);
        return maths(
          `Which number comes just after ${a}?`,
          a + 1,
          `Count up out loud: ${a - 2}, ${a - 1}, ${a} …`,
          `${a + 1} is one more than ${a}.`
        );
      }
    ],

    "8-9": [
      function addTens() {
        const a = randomInt(15, 60);
        const b = randomInt(12, 39);
        return maths(
          `What is ${a} + ${b}?`,
          a + b,
          "Add the tens first. Next add the ones, then put them together.",
          `${a} + ${b} = ${a + b}.`,
          { likely: [a + b - 10, a + b + 10] }
        );
      },
      function takeTens() {
        const a = randomInt(50, 99);
        const b = randomInt(12, 39);
        return maths(
          `What is ${a} − ${b}?`,
          a - b,
          `Take away ${Math.floor(b / 10) * 10} first, then take away ${b % 10} more.`,
          `${a} − ${b} = ${a - b}.`,
          { likely: [a - b + 10, a - b - 10] }
        );
      },
      function times() {
        const a = randomInt(3, 10);
        const b = randomInt(3, 10);
        return maths(
          `What is ${a} × ${b}?`,
          a * b,
          `Think of ${a} groups with ${b} in each group.`,
          `${a} × ${b} = ${a * b}.`,
          { likely: [a * b + b, a * b - b, a + b] }
        );
      },
      function buy() {
        const name = pick(data.names);
        const thing = pick(data.shopItems);
        const count = randomInt(2, 5);
        const total = count * thing.price;
        return maths(
          `${name} buys ${count} ${thing.plural}. Each one costs ${naira(thing.price)}. How much is that altogether?`,
          total,
          `Add ${naira(thing.price)} once for each of the ${count} ${thing.plural}.`,
          `${count} × ${naira(thing.price)} = ${naira(total)}.`,
          { step: thing.price, format: naira }
        );
      },
      function change() {
        const name = pick(data.names);
        const cost = randomInt(3, 9) * 50;
        return maths(
          `${name} spends ${naira(cost)} and pays with a ₦500 note. How much change should ${name} get?`,
          500 - cost,
          `Count up from ${naira(cost)} until you reach ₦500.`,
          `₦500 − ${naira(cost)} = ${naira(500 - cost)}.`,
          { step: 50, format: naira }
        );
      }
    ],

    "10-12": [
      function bigTimes() {
        const a = randomInt(12, 29);
        const b = randomInt(3, 9);
        const tens = Math.floor(a / 10) * 10;
        return maths(
          `What is ${a} × ${b}?`,
          a * b,
          `Split ${a} into ${tens} and ${a - tens}. Multiply each part by ${b}, then add.`,
          `${tens} × ${b} = ${tens * b} and ${a - tens} × ${b} = ${(a - tens) * b}. Together they make ${a * b}.`,
          { likely: [a * b + 10, a * b - 10, a * b + b] }
        );
      },
      function divide() {
        const a = randomInt(6, 12);
        const b = randomInt(4, 12);
        return maths(
          `What is ${a * b} ÷ ${b}?`,
          a,
          `Ask yourself: ${b} times what number makes ${a * b}?`,
          `${b} × ${a} = ${a * b}, so ${a * b} ÷ ${b} = ${a}.`
        );
      },
      function order() {
        const a = randomInt(3, 12);
        const b = randomInt(3, 9);
        const c = randomInt(2, 6);
        return maths(
          `What is ${a} + ${b} × ${c}?`,
          a + b * c,
          "Multiply before you add.",
          `${b} × ${c} = ${b * c}, then ${a} + ${b * c} = ${a + b * c}.`,
          { likely: [(a + b) * c] }
        );
      },
      function percent() {
        const rate = pick([
          { of: 10, hint: "10% means one part out of ten, so divide by 10." },
          { of: 20, hint: "Find 10% by dividing by 10, then double it." },
          { of: 25, hint: "25% is the same as one quarter, so divide by 4." },
          { of: 50, hint: "50% is the same as one half." }
        ]);
        const total = randomInt(2, 10) * 200;
        const answer = (total * rate.of) / 100;
        return maths(
          `What is ${rate.of}% of ${naira(total)}?`,
          answer,
          rate.hint,
          `${rate.of}% of ${naira(total)} is ${naira(answer)}.`,
          { likely: [answer * 2, answer / 2], step: 10, format: naira }
        );
      },
      function fraction() {
        const bottom = pick([3, 4, 5]);
        const top = randomInt(2, bottom - 1);
        const part = randomInt(3, 9);
        const whole = bottom * part;
        return maths(
          `What is ${top}/${bottom} of ${whole}?`,
          top * part,
          `Divide ${whole} by ${bottom} to find one part. Then multiply by ${top}.`,
          `${whole} ÷ ${bottom} = ${part}, and ${part} × ${top} = ${top * part}.`,
          { likely: [part] }
        );
      },
      function area() {
        const long = randomInt(6, 12);
        const wide = randomInt(3, 5);
        return maths(
          `A rectangular garden is ${long} metres long and ${wide} metres wide. What is its area?`,
          long * wide,
          "Area is the space inside. Multiply the length by the width.",
          `${long} × ${wide} = ${long * wide} square metres.`,
          { likely: [2 * (long + wide), long + wide], format: (n) => n + " square metres" }
        );
      }
    ]
  };

  // Uses different kinds of question before repeating a kind.
  function makeMathsRound(forLevel) {
    const makers = shuffle(MATHS_MAKERS[forLevel]);
    const round = [];
    const seen = new Set();
    for (let i = 0; round.length < QUESTIONS_PER_ROUND; i += 1) {
      const question = makers[i % makers.length]();
      const key = question.text + (question.pictureLabel || "");
      if (!seen.has(key)) {
        seen.add(key);
        round.push(question);
      }
    }
    return round;
  }

  function playMaths() {
    runSteps("maths", makeMathsRound(level), drawQuestion);
  }

  // ---------- Quick Quiz ----------

  function playQuiz() {
    const questions = shuffle(data.quiz[level]).slice(0, QUESTIONS_PER_ROUND);
    runSteps("quiz", questions, drawQuestion);
  }

  // ---------- Word Builder ----------

  function playWords() {
    runSteps("words", shuffle(data.words[level]).slice(0, WORDS_PER_ROUND), drawWord);
  }

  function drawWord({ word, clue }, solved) {
    const letters = word.split("");
    const places = letters.map(() => null); // the tile sitting in each place
    let finished = false;
    let tries = 0;

    // Shuffle again if the letters happen to come out already spelling the word.
    let mixed;
    do {
      mixed = shuffle(letters);
    } while (mixed.join("") === word);

    const tiles = mixed.map((letter) => {
      const button = el("button", { className: "tile", type: "button" }, letter);
      const tile = { letter, button, fixed: false };
      button.addEventListener("click", () => {
        if (finished || places.includes(tile)) return;
        places[places.indexOf(null)] = tile;
        afterMove();
      });
      return tile;
    });

    const row = el("div", { className: "word-places" });
    row.setAttribute("role", "img");
    const boxes = letters.map(() => el("span", { className: "word-place" }));
    row.append(...boxes);

    const back = el("button", { className: "button", type: "button" }, "Take back a letter");
    const help = el("button", { className: "button", type: "button" }, "Give me a letter");

    // The last letter the child placed, ignoring those already known to be right.
    function lastLoosePlace() {
      for (let i = places.length - 1; i >= 0; i -= 1) {
        if (places[i] && !places[i].fixed) return i;
      }
      return -1;
    }

    function refresh() {
      boxes.forEach((box, i) => {
        box.textContent = places[i] ? places[i].letter : "";
        box.classList.toggle("is-fixed", Boolean(places[i] && places[i].fixed));
      });
      row.setAttribute(
        "aria-label",
        "Your word so far: " + places.map((tile) => (tile ? tile.letter : "blank")).join(", ")
      );
      tiles.forEach((tile) => {
        tile.button.setAttribute("aria-disabled", String(finished || places.includes(tile)));
      });
      back.setAttribute("aria-disabled", String(finished || lastLoosePlace() === -1));
      help.setAttribute("aria-disabled", String(finished));
    }

    function afterMove() {
      if (places.includes(null)) {
        refresh();
        say("So far: " + places.map((tile) => (tile ? tile.letter : "_")).join(" "));
        return;
      }
      tries += 1;
      if (places.every((tile, i) => tile.letter === letters[i])) {
        finished = true;
        places.forEach((tile) => { tile.fixed = true; });
        refresh();
        const praise = tries > 1 ? "You kept trying and got it!" : pick(PRAISE);
        solved(`${praise} You spelled “${word}”.`);
        return;
      }
      // Keep the letters that are right, so every try gets closer to the word.
      let right = 0;
      places.forEach((tile, i) => {
        if (tile.letter === letters[i]) {
          tile.fixed = true;
          right += 1;
        } else {
          places[i] = null;
        }
      });
      refresh();
      say(
        pick(ENCOURAGE) +
          (right
            ? " The letters in the right place have stayed. Try the others again."
            : ` The word starts with “${letters[0]}”. Try again.`)
      );
    }

    back.addEventListener("click", () => {
      const last = lastLoosePlace();
      if (finished || last === -1) return;
      const letter = places[last].letter;
      places[last] = null;
      refresh();
      say(`You took back “${letter}”.`);
    });

    help.addEventListener("click", () => {
      if (finished) return;
      const spot = places.findIndex((tile, i) => !tile || tile.letter !== letters[i]);
      places[spot] = null;
      // Prefer a tile nobody is using. Otherwise borrow it from a wrong place.
      let tile = tiles.find((t) => t.letter === letters[spot] && !places.includes(t));
      if (!tile) {
        const from = places.findIndex((t, i) => t && t.letter === letters[spot] && t.letter !== letters[i]);
        tile = places[from];
        places[from] = null;
      }
      tile.fixed = true;
      places[spot] = tile;
      afterMove();
    });

    stage.append(
      stepHeading("Clue: " + clue),
      row,
      el("div", { className: "tiles" }, ...tiles.map((tile) => tile.button)),
      el("div", { className: "button-row" }, back, help)
    );
    refresh();
  }

  // ---------- Memory Match ----------

  /*
    Makes pairs of cards. Each card has "face" (what you see) and "name"
    (what a screen reader says). Older children match different things:
    ages 8-9 match a picture to its word, ages 10-12 match a sum to its answer.
  */
  function makePairs() {
    if (level === "10-12") {
      const pairs = new Map(); // the answer is the key, so no two pairs share an answer
      while (pairs.size < 8) {
        const a = randomInt(3, 12);
        const b = randomInt(3, 12);
        pairs.set(a * b, `${a} × ${b}`);
      }
      return [...pairs].map(([answer, sum]) => [
        { face: sum, name: sum },
        { face: String(answer), name: String(answer) }
      ]);
    }
    const count = level === "8-9" ? 6 : 4;
    return shuffle(data.memoryPictures).slice(0, count).map(({ emoji, word }) => {
      const picture = { face: emoji, name: "picture of " + word, isPicture: true };
      return level === "8-9" ? [picture, { face: word, name: "the word " + word }] : [picture, { ...picture }];
    });
  }

  function playMemory() {
    runSteps("memory", [makePairs()], drawMemory);
  }

  function drawMemory(pairs, solved) {
    let open = []; // cards face up that are not matched yet
    let found = 0;
    let turns = 0;

    const cards = shuffle(
      pairs.flatMap((pair, pairNumber) => pair.map((card) => ({ ...card, pairNumber, matched: false })))
    );

    cards.forEach((card, i) => {
      card.position = i + 1;
      card.button = el("button", { className: "memory-card", type: "button" });
      card.button.addEventListener("click", () => turnOver(card));
      paint(card);
    });

    function paint(card) {
      const up = card.matched || open.includes(card);
      card.button.dataset.state = card.matched ? "matched" : up ? "up" : "down";
      card.button.classList.toggle("is-picture", up && Boolean(card.isPicture));
      card.button.textContent = up ? card.face : "?";
      card.button.setAttribute(
        "aria-label",
        `Card ${card.position}: ` + (up ? card.name : "face down") + (card.matched ? ", matched" : "")
      );
      card.button.setAttribute("aria-disabled", String(card.matched));
    }

    function turnOver(card) {
      if (card.matched || (open.length === 1 && open[0] === card)) return;
      // Two cards that do not match stay up until the child is ready to move on.
      // A timer would rush children who read slowly. Tapping one of those two
      // cards is allowed, and starts the next turn with it.
      if (open.length === 2) {
        const old = open;
        open = [];
        old.forEach(paint);
      }
      open.push(card);
      paint(card);
      if (open.length === 1) {
        say(`You found ${card.name}. Where is its match?`);
        return;
      }

      turns += 1;
      const [first, second] = open;
      if (first.pairNumber !== second.pairNumber) {
        say(`${pick(ENCOURAGE)} ${explainMiss(first, second)} Remember where they are, then turn over another card.`);
        return;
      }
      first.matched = second.matched = true;
      open = [];
      [first, second].forEach(paint);
      found += 1;
      if (found === pairs.length) {
        solved(`You found all ${pairs.length} pairs in ${turns} turns. Great remembering!`);
      } else {
        say(`It’s a match! ${found} of ${pairs.length} pairs found.`);
      }
    }

    function explainMiss(first, second) {
      return `That was ${first.name} and ${second.name}. They are not a pair.`;
    }

    const board = el("div", { className: "memory-board" }, ...cards.map((card) => card.button));
    board.dataset.level = level;
    stage.append(stepHeading(data.memoryInstructions[level]), board);
  }

  // ---------- Market Money ----------

  /*
    Makes one thing to pay for. Ages 5-7 buy one thing, ages 8-9 buy two,
    and ages 10-12 buy several of one thing and one of another.
    Every price is made from the smallest note, so there is always a way to pay exactly.
    "sum" shows how to work out the total. It is empty when there is only one price.
  */
  function makeStall(forLevel) {
    const [first, second] = shuffle(data.market.things);
    if (forLevel === "5-7") {
      const total = randomInt(2, 10) * 10;
      const thing = first.one[0].toUpperCase() + first.one.slice(1);
      return { text: `${thing} costs ${naira(total)}. Pay for it.`, picture: first.picture, total, sum: "" };
    }

    const count = forLevel === "8-9" ? 1 : randomInt(2, 5);
    const priceA = randomInt(2, 9) * 50;
    const priceB = randomInt(2, 9) * 50;
    const total = count * priceA + priceB;
    const start = count === 1
      ? `${first.one} for ${naira(priceA)}`
      : `${count} ${first.many} for ${naira(priceA)} each`;
    return {
      text: `You buy ${start} and ${second.one} for ${naira(priceB)}. Pay for everything.`,
      picture: first.picture.repeat(count) + " + " + second.picture,
      total,
      sum: count === 1
        ? `${naira(priceA)} + ${naira(priceB)} = ${naira(total)}.`
        : `${count} × ${naira(priceA)} = ${naira(count * priceA)}, then add ${naira(priceB)} to make ${naira(total)}.`
    };
  }

  function playMarket() {
    // The text is the key, so the same question cannot come up twice in a round.
    const round = new Map();
    while (round.size < STALLS_PER_ROUND) {
      const stall = makeStall(level);
      round.set(stall.text, stall);
    }
    runSteps("market", [...round.values()], drawStall);
  }

  function drawStall({ text, picture, total, sum }, solved) {
    const paid = []; // the notes on the table, in the order they were put down
    let tries = 0;
    let finished = false;

    const paidTotal = () => paid.reduce((soFar, value) => soFar + value, 0);
    const soFar = () => `On the table: ${naira(paidTotal())}.`;

    function note(tag, value, properties) {
      const paper = el(tag, { className: "note", ...properties }, naira(value));
      paper.dataset.value = value;
      return paper;
    }

    const table = el("div", { className: "market-table" });
    table.setAttribute("role", "img");
    const wallet = data.market.notes[level].map((value) => {
      const button = note("button", value, { type: "button" });
      button.setAttribute("aria-label", `Put down ${naira(value)}`);
      button.addEventListener("click", () => putDown(value));
      return button;
    });
    const back = el("button", { className: "button", type: "button" }, "Take back a note");
    const pay = el("button", { className: "button button-main", type: "button" }, "Pay");

    function refresh() {
      table.replaceChildren(...paid.map((value) => note("span", value)));
      table.setAttribute(
        "aria-label",
        paid.length ? "Notes on the table: " + paid.map(naira).join(", ") : "The table is empty"
      );
      back.setAttribute("aria-disabled", String(finished || paid.length === 0));
      [...wallet, pay].forEach((button) => button.setAttribute("aria-disabled", String(finished)));
    }

    function putDown(value) {
      if (finished) return;
      if (paid.length === MOST_NOTES) {
        say("The table is full. Take back some notes and try bigger ones.");
        return;
      }
      paid.push(value);
      refresh();
      say(soFar());
    }

    back.addEventListener("click", () => {
      if (finished || paid.length === 0) return;
      const value = paid.pop();
      refresh();
      say(`You took back ${naira(value)}. ${soFar()}`);
    });

    pay.addEventListener("click", () => {
      if (finished) return;
      if (paid.length === 0) {
        say("The table is empty. Tap a note to put it down.");
        return;
      }
      tries += 1;
      if (paidTotal() !== total) {
        const size = paidTotal() < total
          ? "That is not enough yet. Put down some more."
          : "That is too much. Take back a note, then try again.";
        // The second time, show how to work it out, so nobody stays stuck.
        const help = tries > 1 && sum ? ` To find the price: ${sum}` : "";
        say(`${pick(ENCOURAGE)} ${soFar()} ${size}${help}`);
        return;
      }
      finished = true;
      refresh();
      const praise = tries > 1 ? "You kept trying and got it!" : pick(PRAISE);
      solved(`${praise} You paid exactly ${naira(total)}. ${sum}`.trim());
    });

    stage.append(
      stepHeading(text),
      el("p", { className: "question-picture", ariaHidden: "true" }, picture),
      table,
      el("p", {}, "Tap the notes to put them on the table:"),
      el("div", { className: "wallet" }, ...wallet),
      el("div", { className: "button-row" }, pay, back)
    );
    refresh();
  }

  // ---------- Opening and closing games ----------

  const GAMES = { maths: playMaths, words: playWords, memory: playMemory, quiz: playQuiz, market: playMarket };

  function showGameFromAddress() {
    const name = window.location.hash.slice(1);

    if (Object.keys(GAMES).includes(name)) {
      if (name === currentGame) return; // for example, after using the skip link
      currentGame = name;
      menu.hidden = true;
      panel.hidden = false;
      title.textContent = data.games[name].title;
      GAMES[name]();
      panel.scrollIntoView();
      return;
    }

    // Other addresses, such as #main from the skip link, should not end a game.
    if (name !== "" && name !== "games") return;

    const cameFrom = currentGame;
    currentGame = null;
    panel.hidden = true;
    menu.hidden = false;
    if (cameFrom) {
      menu.querySelector(`a[href="#${cameFrom}"]`).focus();
    }
  }

  function setUpLevels() {
    const saved = storage.load().level;
    if (data.levels.some((item) => item.id === saved)) level = saved;

    radioChoices(document.querySelector("#level-choices"), "level", data.levels, level, (id) => {
      level = id;
      storage.setLevel(level);
    });
  }

  setUpLevels();
  showGameFromAddress();
  window.addEventListener("hashchange", showGameFromAddress);

  // Shared so the sums can be checked from the browser console.
  BrightSpark.makeMathsRound = makeMathsRound;
  BrightSpark.makeStall = makeStall;
})();
