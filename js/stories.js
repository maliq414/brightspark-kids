/*
  stories.js: the story reader on stories.html.
  The address decides what is showing: stories.html#quiet-drum opens that story,
  so the Back button returns to the list. The stories themselves are in data.js.
*/
(function () {
  "use strict";

  const { data, storage } = BrightSpark;
  const { el, radioChoices, makeQuestion } = BrightSpark.ui;
  const { friends, music } = BrightSpark;

  const get = (selector) => document.querySelector(selector);
  const menu = get("#story-menu");
  const reader = get("#reader");
  const words = get("#reader-text");
  const questions = get("#reader-questions");
  const ending = get("#reader-ending");
  const readButton = get("#read-aloud");
  const readMessage = get("#read-message");

  let current = null; // the story being read

  // ---------- The list of stories ----------

  function showList() {
    const finished = storage.load().storiesRead;
    get("#story-list").replaceChildren(
      ...data.stories.map((story) =>
        el(
          "li",
          { className: "game-card" },
          el("span", { className: "story-picture" }, friends.make(story.friend, story.picture)),
          el(
            "div",
            {},
            el("h3", {}, el("a", { href: "#" + story.id }, story.title)),
            el("p", {}, story.about),
            finished.includes(story.id) ? el("p", { className: "story-done" }, "✓ Finished") : ""
          )
        )
      )
    );
  }

  // ---------- Reading aloud ----------

  /*
    Speech is an extra, so the button stays hidden in browsers without it.
    The story is spoken one sentence at a time, because some browsers
    go silent part of the way through long pieces of text.
  */
  const canSpeak = "speechSynthesis" in window && "SpeechSynthesisUtterance" in window;
  let reading = 0; // goes up each time reading starts or stops, so old events are ignored
  let isReading = false;
  let spoken = null; // some browsers stop early unless we keep hold of this

  function chooseVoice() {
    const english = window.speechSynthesis
      .getVoices()
      .filter((voice) => voice.lang.toLowerCase().startsWith("en"));
    const score = (voice) =>
      (voice.localService ? 10 : 0) + // works offline
      (/^en[-_]NG/i.test(voice.lang) ? 5 : 0) +
      (/^en[-_]GB/i.test(voice.lang) ? 2 : 0);
    return english.sort((a, b) => score(b) - score(a))[0] || null;
  }

  function markParagraph(index) {
    [...words.children].forEach((paragraph, i) => {
      paragraph.classList.toggle("is-spoken", i === index);
    });
    if (index === -1) lightUp("is-sentence", null);
  }

  // Splits after . ! or ? (and any closing quote mark), keeping every word.
  function splitSentences(text) {
    return text.match(/[^.!?]+[.!?]*[”’]*\s*/g) || [text];
  }

  /*
    Puts every sentence in its own span, and every word in a smaller span inside it.
    The story looks the same, but now one word at a time can light up.
  */
  function storyParagraph(text) {
    const sentences = splitSentences(text).map((sentence) =>
      el(
        "span",
        { className: "sentence" },
        // Odd places in this list are the spaces between the words.
        ...sentence.split(/(\s+)/).map((part, i) =>
          i % 2 === 0 && part !== "" ? el("span", { className: "word" }, part) : part
        )
      )
    );
    return el("p", {}, ...sentences);
  }

  // Moves a highlight to one element, or removes it if there is none.
  function lightUp(className, element) {
    words.querySelectorAll("." + className).forEach((old) => old.classList.remove(className));
    if (className === "is-sentence") lightUp("is-word", null);
    if (element) element.classList.add(className);
  }

  /*
    The voice says how many letters into the sentence it is. This counts along
    the words to find the one that starts at, or just before, that place.
  */
  function findWord(sentence, letters) {
    let start = 0;
    let found = null;
    sentence.childNodes.forEach((part) => {
      if (start <= letters && part.nodeType === Node.ELEMENT_NODE) found = part;
      start += part.textContent.length;
    });
    return found;
  }

  function isOnScreen(element) {
    const box = element.getBoundingClientRect();
    return box.bottom > 0 && box.top < window.innerHeight;
  }

  // Lights up a sentence, and keeps it in view unless the child has scrolled away.
  function showSentence(sentence) {
    const before = words.querySelector(".is-sentence");
    const following = !before || isOnScreen(before);
    lightUp("is-sentence", sentence);
    const box = sentence.getBoundingClientRect();
    if (following && before && (box.bottom > window.innerHeight || box.top < 0)) {
      sentence.scrollIntoView({ block: "center" });
    }
  }

  function stopReading() {
    if (!canSpeak) return;
    reading += 1;
    isReading = false;
    window.speechSynthesis.cancel();
    music.setReading(false);
    readButton.textContent = "Read to me";
    markParagraph(-1);
  }

  function startReading() {
    stopReading();
    const thisReading = reading;
    const voice = chooseVoice();
    // The title comes first. It is not part of the text, so it has no place to light up.
    const sentences = [{ text: current.title + ".", paragraph: -1, place: null }];
    [...words.children].forEach((paragraph, i) => {
      [...paragraph.children].forEach((place) => {
        sentences.push({ text: place.textContent, paragraph: i, place });
      });
    });

    isReading = true;
    music.setReading(true); // the tune waits, so every word is clear
    readButton.textContent = "Stop reading";
    readMessage.textContent = "";

    function speakNext(index) {
      if (thisReading !== reading) return;
      if (index === sentences.length) {
        stopReading();
        return;
      }
      const { text, paragraph, place } = sentences[index];
      markParagraph(paragraph);
      if (place) showSentence(place);
      spoken = new SpeechSynthesisUtterance(text);
      // Not every voice reports its words. Without this, the whole sentence stays lit.
      spoken.onboundary = (event) => {
        if (thisReading !== reading || !place || event.name === "sentence") return;
        lightUp("is-word", findWord(place, event.charIndex));
      };
      spoken.lang = voice ? voice.lang : "en";
      if (voice) spoken.voice = voice;
      spoken.rate = 0.9; // a little slower, so children can follow the words
      spoken.onend = () => speakNext(index + 1);
      spoken.onerror = () => {
        if (thisReading !== reading) return;
        stopReading();
        readMessage.textContent = "Sorry, this device could not read aloud. You can still read the words yourself.";
      };
      window.speechSynthesis.speak(spoken);
    }
    speakNext(0);
  }

  // ---------- One story ----------

  function openStory(story) {
    current = story;
    readMessage.textContent = "";
    ending.replaceChildren();
    get("#reader-title").textContent = story.title;
    get("#reader-picture").replaceChildren(friends.make(story.friend, story.picture));
    words.replaceChildren(...story.paragraphs.map(storyParagraph));

    let left = story.questions.length;
    questions.replaceChildren(
      ...story.questions.map((question, i) => {
        const message = el("p", { className: "message" });
        message.setAttribute("role", "status");
        const say = (text) => { message.textContent = text; };
        return el(
          "section",
          { className: "reader-question" },
          ...makeQuestion({ ...question, text: `${i + 1}. ${question.text}` }, say, (text) => {
            say(text);
            left -= 1;
            if (left === 0) showFinishButton(story);
          }),
          message
        );
      })
    );
  }

  function showFinishButton(story) {
    const button = el("button", { className: "button button-main", type: "button" }, "Finish and get my star");
    button.addEventListener("click", () => {
      storage.finishStory(story.id);
      stopReading();
      const heading = el("h3", { className: "step-heading", tabIndex: -1 }, "You finished! You earned 1 star.");
      ending.replaceChildren(
        el(
          "div",
          { className: "finish-row" },
          el("p", { className: "finish-star", ariaHidden: "true" }, "★"),
          story.friend ? friends.make(story.friend, story.picture) : ""
        ),
        heading,
        el("p", {}, el("strong", {}, "To remember: "), story.lesson),
        el("p", {}, el("strong", {}, "Now make your own: "), story.makeYourOwn),
        el(
          "div",
          { className: "button-row" },
          el("a", { className: "button button-main", href: "#stories" }, "Choose another story"),
          el("a", { className: "button", href: "create.html#story" }, "Write my own")
        )
      );
      heading.focus();
    });
    ending.replaceChildren(button);
    button.scrollIntoView({ block: "nearest" });
  }

  // ---------- Opening and closing stories ----------

  function showFromAddress() {
    const id = window.location.hash.slice(1);
    const story = data.stories.find((item) => item.id === id);

    if (story) {
      if (story === current) return; // for example, after using the skip link
      stopReading();
      menu.hidden = true;
      reader.hidden = false;
      openStory(story);
      get("#reader-title").focus();
      window.scrollTo(0, 0);
      return;
    }

    // Other addresses, such as #main from the skip link, should not close a story.
    if (id !== "" && id !== "stories") return;

    const cameFrom = current;
    stopReading();
    current = null;
    reader.hidden = true;
    menu.hidden = false;
    showList();
    if (cameFrom) menu.querySelector(`a[href="#${cameFrom.id}"]`).focus();
  }

  const SIZES = ["Normal", "Large", "Extra large"];
  const savedSize = storage.load().textSize;
  const firstSize = SIZES.includes(savedSize) ? savedSize : SIZES[0];
  words.dataset.size = firstSize;
  radioChoices(
    get("#text-sizes"),
    "text-size",
    SIZES.map((name) => ({ id: name, label: name })),
    firstSize,
    (name) => {
      words.dataset.size = name;
      storage.setTextSize(name);
    }
  );

  if (canSpeak) {
    readButton.hidden = false;
    readButton.addEventListener("click", () => (isReading ? stopReading() : startReading()));
    // Asking early gives slow browsers time to load their list of voices.
    window.speechSynthesis.getVoices();
    // Without this, some browsers keep talking after the page has closed.
    window.addEventListener("pagehide", stopReading);
  }

  showList();
  showFromAddress();
  window.addEventListener("hashchange", showFromAddress);
})();
