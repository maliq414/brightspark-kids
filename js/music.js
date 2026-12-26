/*
  music.js: a soft tune, and the "Play music" button.
  There is no sound file. The browser makes the tune itself from the notes below,
  so it works offline and there is nothing to download.
  Music is off until a child turns it on.
*/
(function () {
  "use strict";

  const { storage } = BrightSpark;
  const button = document.querySelector("#music-button");

  // ---------- The tune (made up for this site) ----------

  // Each group is one bar of eight steps. A number is a note, and a dot is a rest.
  const MELODY = [
    "4.5.6.5.", "4.3.4...", "3.4.5.4.", "3.2.3...",
    "6.7.8.7.", "6.5.6...", "5.4.3.4.", "2.3.1...",
    "4.564.5.", "6.5.4...", "3.453.4.", "5.4.3...",
    "8.7.6.7.", "5.6.5...", "4.5.4.3.", "2.2.1..."
  ];
  const NOTES = [0, 261.6, 293.7, 329.6, 392, 440, 523.3, 587.3, 659.3]; // how high each number sounds
  const LOW_NOTES = [
    130.8, 130.8, 110, 110, 130.8, 174.6, 130.8, 196,
    130.8, 110, 110, 130.8, 130.8, 174.6, 130.8, 130.8
  ];
  const DRUM = "L..h..h."; // L is a low tap, h is a higher one

  const VOLUME = 0.2; // quiet enough to think over: 0 is silent, 1 is full
  const STEP = 0.3; // seconds
  const RATE = 24000; // sound points per second: half the usual number, to save memory
  const STEP_POINTS = STEP * RATE;

  /*
    Makes one sound as a list of numbers. It starts quickly and fades away, like a
    plucked thumb piano. If there is an endPitch, the sound slides down to it.
  */
  function pluck(pitch, loudness, seconds, endPitch = pitch) {
    const points = new Float32Array(Math.round(seconds * RATE));
    let turn = 0;
    for (let i = 0; i < points.length; i += 1) {
      const done = i / points.length; // from 0 at the start to 1 at the end
      const rise = Math.min(1, i / (0.008 * RATE));
      const fade = Math.exp(-6 * done) * (1 - done);
      turn += (2 * Math.PI * (pitch + (endPitch - pitch) * Math.sqrt(done))) / RATE;
      points[i] = Math.sin(turn) * rise * fade * loudness;
    }
    return points;
  }

  /*
    Builds the whole tune. Each different sound is made once, then copied to every
    place it is needed. This is quick, so a slow phone does not have to wait.
  */
  function makeTune() {
    const tune = context.createBuffer(1, Math.round(MELODY.length * 8 * STEP_POINTS), RATE);
    const all = tune.getChannelData(0);

    // Going past the end carries on from the beginning, so the repeat has no gap.
    function add(sound, step) {
      const from = Math.round(step * STEP_POINTS);
      for (let i = 0; i < sound.length; i += 1) all[(from + i) % all.length] += sound[i];
    }

    const notes = NOTES.map((pitch) => pluck(pitch, 0.5, 1.1));
    const clicks = NOTES.map((pitch) => pluck(pitch * 3, 0.07, 0.15)); // the "tik" of a metal key
    // A talking drum bends its note, so the pitch slides down.
    const drums = { L: pluck(170, 0.3, 0.3, 95), h: pluck(260, 0.14, 0.2, 190) };

    MELODY.forEach((bar, barNumber) => {
      add(pluck(LOW_NOTES[barNumber], 0.35, 1.4), barNumber * 8);
      [...bar].forEach((note, i) => {
        const step = barNumber * 8 + i;
        if (note !== ".") {
          add(notes[note], step);
          add(clicks[note], step);
        }
        if (drums[DRUM[i]]) add(drums[DRUM[i]], step);
      });
    });
    return tune;
  }
  // ---------- Playing it ----------

  let context = null; // the browser's sound system, made after the first tap
  let volume = null;
  let reading = false; // true while "Read to me" is talking
  let sleep = 0;

  const wanted = () => storage.load().music;
  const isBroken = () => button.getAttribute("aria-disabled") === "true";

  // Makes the button and the sound agree with the saved choice.
  function refresh() {
    if (isBroken()) return;
    const on = wanted() && context !== null;
    button.textContent = on ? "Stop music" : "Play music";
    if (!context) return;

    const play = on && !reading && !document.hidden;
    window.clearTimeout(sleep);
    // Fades instead of stopping suddenly.
    volume.gain.setTargetAtTime(play ? VOLUME : 0, context.currentTime, 0.1);
    if (play) context.resume().catch(() => {});
    else sleep = window.setTimeout(() => context.suspend(), 600);
  }

  // Browsers only allow sound after a tap or a key press, so this must run from one.
  function start() {
    try {
      context = new AudioContext();
      volume = context.createGain();
      volume.gain.value = 0;
      volume.connect(context.destination);
      refresh();
      const player = context.createBufferSource();
      player.buffer = makeTune();
      player.loop = true;
      player.connect(volume);
      player.start();
    } catch (error) {
      window.clearTimeout(sleep);
      context = null;
      button.textContent = "No music here";
      button.setAttribute("aria-disabled", "true");
    }
  }

  button.addEventListener("click", () => {
    if (isBroken()) return;
    const turnOn = !(wanted() && context);
    if (turnOn && !context) start();
    storage.setMusic(turnOn); // sends "progresschange", which runs refresh
  });

  // If music was on when the child changed page, the first tap brings it back.
  function wakeUp(event) {
    if (!wanted() || isBroken()) return;
    // Not for the button itself, or for links that are about to leave this page.
    if (event.target.closest("#music-button, a:not([href^='#'])")) return;
    if (!context) start();
    else if (context.state !== "running") refresh();
  }

  if (window.AudioContext) {
    button.hidden = false;
    document.addEventListener("click", wakeUp);
    document.addEventListener("keydown", wakeUp);
    document.addEventListener("progresschange", refresh);
    document.addEventListener("visibilitychange", refresh); // quiet when the page is not showing
    window.addEventListener("storage", refresh);
    window.addEventListener("pageshow", refresh);
  }

  BrightSpark.music = {
    // stories.js calls this so the tune never covers the reading voice.
    setReading(isReading) {
      reading = isReading;
      refresh();
    }
  };
})();
