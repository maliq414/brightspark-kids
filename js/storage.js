/*
  storage.js: saves, loads and resets progress on this device.
  Other scripts never touch localStorage directly. They use BrightSpark.storage,
  so all the "what if saving is blocked?" handling lives in this one file.
*/
(function () {
  "use strict";

  const KEY = "brightspark-progress-v1";

  // Used when localStorage is blocked: progress lasts until the page closes.
  let memoryCopy = null;
  let available = true;

  // A function, not a shared object, so a reset always gets a fresh copy.
  function emptyProgress() {
    return {
      stars: 0,
      dailyDone: [], // dates of finished daily activities, such as "2026-01-31"
      level: "", // the last age group chosen in Learn
      gamesDone: { maths: 0, words: 0, memory: 0, quiz: 0, market: 0 }, // finished rounds
      made: { drawing: 0, pattern: 0, story: 0 }, // finished creations
      storiesRead: [], // ids of finished stories from the Stories page
      textSize: "", // the size chosen in the story reader
      music: false, // true if the child turned the music on
      still: false, // true if the child paused the moving characters
      stories: [], // saved writing: { id, starter, text }
      storyDraft: { starter: "", text: "", editing: "" } // unfinished writing
    };
  }

  // Copies the counts we know about, and ignores anything that is not a count.
  function tidyCounts(clean, saved) {
    if (!saved || typeof saved !== "object") return;
    Object.keys(clean).forEach((name) => {
      if (Number.isInteger(saved[name]) && saved[name] >= 0) clean[name] = saved[name];
    });
  }

  // True if every named part of the item is text.
  function hasText(item, ...names) {
    return Boolean(item) && names.every((name) => typeof item[name] === "string");
  }

  // Saved data can be damaged or come from an older version of the site,
  // so only keep the parts that have the type we expect.
  function tidy(saved) {
    const clean = emptyProgress();
    if (!saved || typeof saved !== "object") return clean;
    if (Number.isInteger(saved.stars) && saved.stars >= 0) clean.stars = saved.stars;
    if (Array.isArray(saved.dailyDone)) {
      clean.dailyDone = saved.dailyDone.filter((day) => typeof day === "string");
    }
    if (typeof saved.level === "string") clean.level = saved.level;
    if (typeof saved.textSize === "string") clean.textSize = saved.textSize;
    clean.music = saved.music === true;
    clean.still = saved.still === true;
    if (Array.isArray(saved.storiesRead)) {
      clean.storiesRead = saved.storiesRead.filter((id) => typeof id === "string");
    }
    tidyCounts(clean.gamesDone, saved.gamesDone);
    tidyCounts(clean.made, saved.made);
    if (Array.isArray(saved.stories)) {
      clean.stories = saved.stories.filter((story) => hasText(story, "id", "starter", "text"));
    }
    if (hasText(saved.storyDraft, "starter", "text", "editing")) clean.storyDraft = saved.storyDraft;
    return clean;
  }

  function load() {
    if (!available) return tidy(memoryCopy);
    let text;
    try {
      text = window.localStorage.getItem(KEY);
    } catch (error) {
      available = false;
      return tidy(memoryCopy);
    }
    try {
      return tidy(JSON.parse(text));
    } catch (error) {
      return emptyProgress(); // the saved text was not valid JSON
    }
  }

  function save(progress) {
    memoryCopy = progress;
    if (!available) return;
    try {
      window.localStorage.setItem(KEY, JSON.stringify(progress));
    } catch (error) {
      available = false;
    }
  }

  // Loads first every time, so two open tabs do not wipe out each other's stars.
  function update(change) {
    const progress = load();
    change(progress);
    save(progress);
    // Pages listen for this event to refresh things like the star counter.
    document.dispatchEvent(new CustomEvent("progresschange"));
    return progress;
  }

  // Returns true only the first time, so each day gives one star.
  function finishDaily(day) {
    if (load().dailyDone.includes(day)) return false;
    update((progress) => {
      progress.dailyDone.push(day);
      progress.stars += 1;
    });
    return true;
  }

  function setLevel(level) {
    update((progress) => {
      progress.level = level;
    });
  }

  // One star for every finished round, however many tries it took.
  function finishGame(game) {
    update((progress) => {
      progress.gamesDone[game] += 1;
      progress.stars += 1;
    });
  }

  function setTextSize(size) {
    update((progress) => {
      progress.textSize = size;
    });
  }

  function setMusic(on) {
    update((progress) => {
      progress.music = on;
    });
  }

  function setStill(still) {
    update((progress) => {
      progress.still = still;
    });
  }

  // Reading a story again earns a star, but it is only listed once.
  function finishStory(id) {
    update((progress) => {
      if (!progress.storiesRead.includes(id)) progress.storiesRead.push(id);
      progress.stars += 1;
    });
  }

  function finishCreation(kind) {
    update((progress) => {
      progress.made[kind] += 1;
      progress.stars += 1;
    });
  }

  // Replaces the story with the same id, or adds it at the top as a new one.
  function saveStory(story) {
    update((progress) => {
      const place = progress.stories.findIndex((old) => old.id === story.id);
      if (place === -1) progress.stories.unshift(story);
      else progress.stories[place] = story;
    });
  }

  function deleteStory(id) {
    update((progress) => {
      progress.stories = progress.stories.filter((story) => story.id !== id);
    });
  }

  function saveStoryDraft(draft) {
    update((progress) => {
      progress.storyDraft = draft;
    });
  }

  function reset() {
    save(emptyProgress());
    document.dispatchEvent(new CustomEvent("progresschange"));
  }

  // Try a real write now, because some browsers only fail when saving.
  try {
    window.localStorage.setItem(KEY + "-test", "1");
    window.localStorage.removeItem(KEY + "-test");
  } catch (error) {
    available = false;
  }

  BrightSpark.storage = {
    load,
    finishDaily,
    setLevel,
    finishGame,
    setTextSize,
    setMusic,
    setStill,
    finishStory,
    finishCreation,
    saveStory,
    deleteStory,
    saveStoryDraft,
    reset,
    isAvailable: () => available
  };
})();
