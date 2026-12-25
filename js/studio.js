/*
  studio.js: the three tools on create.html.
  Draw, Pattern Maker and Story Starter each have their own set-up function.
  The address decides which one is showing, for example create.html#pattern.
*/
(function () {
  "use strict";

  const { data, storage } = BrightSpark;
  const { el, pick, radioChoices, askFirst } = BrightSpark.ui;

  const get = (selector) => document.querySelector(selector);

  const colourChoices = data.colours.map((colour) => ({
    id: colour.name,
    label: colour.name,
    swatch: colour.value
  }));
  const colourValue = (name) => data.colours.find((colour) => colour.name === name).value;

  function isOff(button) {
    return button.getAttribute("aria-disabled") === "true";
  }

  // Turns a canvas into a PNG file and hands it to the browser to download.
  function savePicture(canvas, fileName, whenSaved, whenFailed) {
    canvas.toBlob((blob) => {
      if (!blob) {
        whenFailed();
        return;
      }
      const address = URL.createObjectURL(blob);
      const link = el("a", { href: address, download: fileName });
      document.body.append(link);
      link.click();
      link.remove();
      // Free the memory, but only after slow phones have had time to start saving.
      setTimeout(() => URL.revokeObjectURL(address), 60000);
      whenSaved();
    }, "image/png");
  }

  // ---------- Draw ----------

  function setUpDrawing() {
    const canvas = get("#canvas");
    const pen = canvas.getContext("2d");
    const cursor = get("#draw-cursor");
    const message = get("#draw-message");
    const undoButton = get("#draw-undo");
    const clearButton = get("#draw-clear");

    const SIZE = canvas.width; // the canvas is square
    const LINE_WIDTH = { Small: 10, Medium: 24, Large: 56 };
    const STAMP_SIZE = { Small: 90, Medium: 150, Large: 240 };

    let tool = "Brush";
    let colour = data.colours[0].name;
    let size = "Medium";
    let stamp = data.stamps[0].name;

    /*
      The drawing is remembered as a list of marks (lines, stamps and clears),
      not as copies of the picture. Undo removes the last mark and draws the
      rest again. This uses far less memory, which matters on small phones.
    */
    const marks = [];
    let line = null; // the line being drawn now
    let finger = null; // the pointer drawing it, so a second finger is ignored
    let starEarnedFor = null; // the last mark when a star was given

    function say(text) {
      message.textContent = text;
    }

    function whitePaper() {
      pen.fillStyle = "#ffffff";
      pen.fillRect(0, 0, SIZE, SIZE);
    }

    function drawDot(mark, [x, y]) {
      pen.fillStyle = mark.colour;
      pen.beginPath();
      pen.arc(x, y, mark.width / 2, 0, Math.PI * 2);
      pen.fill();
    }

    function drawPiece(mark, from, to) {
      pen.strokeStyle = mark.colour;
      pen.lineWidth = mark.width;
      pen.lineCap = "round";
      pen.beginPath();
      pen.moveTo(...from);
      pen.lineTo(...to);
      pen.stroke();
    }

    function drawMark(mark) {
      if (mark.type === "clear") {
        whitePaper();
      } else if (mark.type === "stamp") {
        pen.fillStyle = "#1e2a5e";
        pen.font = `${mark.size}px "Segoe UI Emoji", "Apple Color Emoji", "Noto Color Emoji", sans-serif`;
        pen.textAlign = "center";
        pen.textBaseline = "middle";
        pen.fillText(mark.picture, ...mark.point);
      } else {
        drawDot(mark, mark.points[0]);
        for (let i = 1; i < mark.points.length; i += 1) {
          drawPiece(mark, mark.points[i - 1], mark.points[i]);
        }
      }
    }

    function redraw() {
      whitePaper();
      marks.forEach(drawMark);
    }

    function isEmpty() {
      return marks.length === 0 || marks[marks.length - 1].type === "clear";
    }

    function refreshButtons() {
      undoButton.setAttribute("aria-disabled", String(marks.length === 0));
      clearButton.setAttribute("aria-disabled", String(isEmpty()));
    }

    function addMark(mark) {
      marks.push(mark);
      drawMark(mark);
      refreshButtons();
    }

    // Puts a stamp down, or begins a line, at this point.
    function startAt(point) {
      if (tool === "Stamp") {
        const { picture } = data.stamps.find((item) => item.name === stamp);
        addMark({ type: "stamp", picture, size: STAMP_SIZE[size], point });
        return;
      }
      const erasing = tool === "Eraser";
      line = {
        type: "line",
        // The paper is white, so the eraser is simply a wider white brush.
        colour: erasing ? "#ffffff" : colourValue(colour),
        width: LINE_WIDTH[size] * (erasing ? 1.5 : 1),
        points: [point]
      };
      addMark(line);
    }

    function continueTo(point) {
      drawPiece(line, line.points[line.points.length - 1], point);
      line.points.push(point);
    }

    // --- Mouse, finger and stylus all arrive as "pointer" events ---

    // The canvas is 900 dots wide inside but smaller on screen, so convert.
    function pointFrom(event) {
      const box = canvas.getBoundingClientRect();
      return [
        ((event.clientX - box.left) / box.width) * SIZE,
        ((event.clientY - box.top) / box.height) * SIZE
      ];
    }

    canvas.addEventListener("pointerdown", (event) => {
      if (finger !== null || event.button !== 0) return;
      stopKeyLine();
      cursor.hidden = true;
      finger = event.pointerId;
      // Keeps the line going if the finger slides off the edge of the paper.
      canvas.setPointerCapture(finger);
      startAt(pointFrom(event));
    });

    canvas.addEventListener("pointermove", (event) => {
      if (event.pointerId !== finger || !line) return;
      // Fast movements arrive in bundles. Using every point keeps curves smooth.
      const bundle = event.getCoalescedEvents ? event.getCoalescedEvents() : [];
      (bundle.length ? bundle : [event]).forEach((part) => continueTo(pointFrom(part)));
    });

    function lift(event) {
      if (event.pointerId !== finger) return;
      finger = null;
      line = null;
    }
    canvas.addEventListener("pointerup", lift);
    canvas.addEventListener("pointercancel", lift);

    // --- Keyboard drawing: arrows move, Space puts the brush down or lifts it ---

    const place = { x: SIZE / 2, y: SIZE / 2 };
    const MOVES = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    let keyLine = false;

    function showCursor() {
      cursor.hidden = false;
      cursor.style.left = (place.x / SIZE) * 100 + "%";
      cursor.style.top = (place.y / SIZE) * 100 + "%";
      cursor.classList.toggle("is-down", keyLine);
    }

    function stopKeyLine() {
      if (!keyLine) return;
      keyLine = false;
      line = null;
    }

    canvas.addEventListener("keydown", (event) => {
      if (finger !== null) return;
      const move = MOVES[event.key];
      if (move) {
        event.preventDefault(); // stop the page from scrolling
        const step = event.shiftKey ? 5 : 25;
        place.x = Math.min(SIZE, Math.max(0, place.x + move[0] * step));
        place.y = Math.min(SIZE, Math.max(0, place.y + move[1] * step));
        if (keyLine) continueTo([place.x, place.y]);
        showCursor();
      } else if (event.key === " " || event.key === "Enter") {
        event.preventDefault();
        if (event.repeat) return;
        if (keyLine) {
          stopKeyLine();
          say("Lifted. Use the arrow keys to move.");
        } else {
          startAt([place.x, place.y]);
          keyLine = tool !== "Stamp";
          say(keyLine ? "Drawing. Use the arrow keys, then press Space to stop." : "Stamped!");
        }
        showCursor();
      }
    });

    canvas.addEventListener("blur", () => {
      stopKeyLine();
      cursor.hidden = true;
    });

    // --- Choices and buttons ---

    const chooseTool = radioChoices(
      get("#draw-tools"),
      "draw-tool",
      ["Brush", "Eraser", "Stamp"].map((name) => ({ id: name, label: name })),
      tool,
      changeTool
    );

    function changeTool(name) {
      tool = name;
      get("#stamp-choices").hidden = tool !== "Stamp";
    }

    radioChoices(get("#draw-colours"), "draw-colour", colourChoices, colour, (name) => {
      colour = name;
      get("#draw-colour-name").textContent = name;
      // Someone who picks a colour wants to draw with it.
      if (tool !== "Brush") {
        chooseTool("Brush");
        changeTool("Brush");
      }
    });
    get("#draw-colour-name").textContent = colour;

    radioChoices(
      get("#draw-sizes"),
      "draw-size",
      Object.keys(LINE_WIDTH).map((name) => ({ id: name, label: name })),
      size,
      (name) => { size = name; }
    );

    radioChoices(
      get("#draw-stamps"),
      "draw-stamp",
      data.stamps.map((item) => ({ id: item.name, label: item.name, picture: item.picture })),
      stamp,
      (name) => { stamp = name; }
    );

    undoButton.addEventListener("click", () => {
      if (isOff(undoButton)) return;
      marks.pop();
      redraw();
      refreshButtons();
      say("Undone.");
    });

    clearButton.addEventListener("click", () => {
      if (isOff(clearButton)) return;
      askFirst(clearButton, {
        question: "Clear your whole picture?",
        yes: "Yes, clear it",
        no: "No, keep it",
        onYes: () => {
          // Clearing is a mark too, so Undo can bring the picture back.
          addMark({ type: "clear" });
          say("All clear. Press Undo if you want your picture back.");
        }
      });
    });

    get("#draw-save").addEventListener("click", () => {
      if (isEmpty()) {
        say("Your paper is empty. Draw something first, then save it.");
        return;
      }
      savePicture(
        canvas,
        "my-drawing.png",
        () => {
          // One star for each picture, not for pressing Save again and again.
          const lastMark = marks[marks.length - 1];
          const isNew = lastMark !== starEarnedFor;
          starEarnedFor = lastMark;
          if (isNew) storage.finishCreation("drawing");
          say(
            "Your picture is saving as my-drawing.png. Look in Downloads." +
              (isNew ? " You earned 1 star!" : "")
          );
        },
        () => say("Sorry, the picture did not save. Please try again.")
      );
    });

    redraw();
    refreshButtons();
  }

  // ---------- Pattern Maker ----------

  function setUpPattern() {
    const COUNT = 6; // squares in each row and column
    const REPEAT = 3; // how many times the pattern repeats on the cloth
    const grid = get("#pattern-grid");
    const cloth = get("#cloth");
    const pen = cloth.getContext("2d");
    const message = get("#pattern-message");
    const clearButton = get("#pattern-clear");

    let colour = data.colours[1].name;
    let shape = "Square";
    let mirror = "Off";
    let changedSinceStar = false;

    // One entry for each square: null, or { colour, shape, upsideDown }
    const squares = Array(COUNT * COUNT).fill(null);

    function say(text) {
      message.textContent = text;
    }

    const buttons = squares.map((_, i) => {
      const button = el("button", { className: "square", type: "button" }, el("span"));
      button.addEventListener("click", () => tap(i));
      return button;
    });
    grid.append(...buttons);

    // The squares that change together when the mirror is on.
    function mirrored(i) {
      const row = Math.floor(i / COUNT);
      const column = i % COUNT;
      const across = mirror === "Left and right" || mirror === "Both";
      const down = mirror === "Up and down" || mirror === "Both";
      const spots = [{ row, column, upsideDown: false }];
      if (across) spots.push({ row, column: COUNT - 1 - column, upsideDown: false });
      if (down) spots.push({ row: COUNT - 1 - row, column, upsideDown: true });
      if (across && down) {
        spots.push({ row: COUNT - 1 - row, column: COUNT - 1 - column, upsideDown: true });
      }
      return spots;
    }

    function tap(i) {
      const now = squares[i];
      // Tapping with the same colour and shape again empties the square.
      const emptying = Boolean(now) && now.colour === colour && now.shape === shape;
      mirrored(i).forEach(({ row, column, upsideDown }) => {
        squares[row * COUNT + column] = emptying ? null : { colour, shape, upsideDown };
      });
      changedSinceStar = true;
      paint();
    }

    function paint() {
      buttons.forEach((button, i) => {
        const square = squares[i];
        const inside = button.firstChild;
        inside.className = square ? "shape-" + square.shape.toLowerCase() : "";
        inside.classList.toggle("is-upside-down", Boolean(square && square.upsideDown));
        inside.style.backgroundColor = square ? colourValue(square.colour) : "";
        button.setAttribute(
          "aria-label",
          `Row ${Math.floor(i / COUNT) + 1}, column ${(i % COUNT) + 1}: ` +
            (square ? `${square.colour} ${square.shape.toLowerCase()}` : "empty")
        );
      });
      clearButton.setAttribute("aria-disabled", String(!squares.some(Boolean)));
      paintCloth();
    }

    function paintCloth() {
      const step = cloth.width / (COUNT * REPEAT);
      pen.fillStyle = "#ffffff";
      pen.fillRect(0, 0, cloth.width, cloth.height);
      for (let row = 0; row < COUNT * REPEAT; row += 1) {
        for (let column = 0; column < COUNT * REPEAT; column += 1) {
          const square = squares[(row % COUNT) * COUNT + (column % COUNT)];
          if (square) paintShape(square, column * step, row * step, step);
        }
      }
    }

    function paintShape(square, x, y, step) {
      const corners = {
        Square: [[0, 0], [1, 0], [1, 1], [0, 1]],
        Triangle: square.upsideDown ? [[0, 0], [1, 0], [0.5, 1]] : [[0.5, 0], [1, 1], [0, 1]],
        Diamond: [[0.5, 0], [1, 0.5], [0.5, 1], [0, 0.5]]
      }[square.shape];
      pen.fillStyle = colourValue(square.colour);
      pen.beginPath();
      if (corners) {
        corners.forEach(([across, down]) => pen.lineTo(x + across * step, y + down * step));
      } else {
        pen.arc(x + step / 2, y + step / 2, step / 2, 0, Math.PI * 2);
      }
      pen.fill();
    }

    /*
      Only one square can be reached with Tab. The arrow keys move between
      squares, so keyboard users do not need to press Tab 36 times.
    */
    let current = 0;
    buttons.forEach((button, i) => { button.tabIndex = i === 0 ? 0 : -1; });

    function moveTo(i) {
      buttons[current].tabIndex = -1;
      current = i;
      buttons[current].tabIndex = 0;
    }

    grid.addEventListener("focusin", (event) => {
      const i = buttons.indexOf(event.target);
      if (i !== -1) moveTo(i);
    });

    grid.addEventListener("keydown", (event) => {
      const row = Math.floor(current / COUNT);
      const column = current % COUNT;
      const next = {
        ArrowLeft: column > 0 && current - 1,
        ArrowRight: column < COUNT - 1 && current + 1,
        ArrowUp: row > 0 && current - COUNT,
        ArrowDown: row < COUNT - 1 && current + COUNT
      }[event.key];
      if (next === undefined) return;
      event.preventDefault();
      if (next !== false) buttons[next].focus();
    });

    radioChoices(get("#pattern-colours"), "pattern-colour", colourChoices, colour, (name) => {
      colour = name;
      get("#pattern-colour-name").textContent = name;
    });
    get("#pattern-colour-name").textContent = colour;

    radioChoices(
      get("#pattern-shapes"),
      "pattern-shape",
      ["Square", "Circle", "Triangle", "Diamond"].map((name) => ({ id: name, label: name })),
      shape,
      (name) => { shape = name; }
    );

    radioChoices(
      get("#pattern-mirror"),
      "pattern-mirror",
      ["Off", "Left and right", "Up and down", "Both"].map((name) => ({ id: name, label: name })),
      mirror,
      (name) => { mirror = name; }
    );

    clearButton.addEventListener("click", () => {
      if (isOff(clearButton)) return;
      askFirst(clearButton, {
        question: "Clear your whole pattern?",
        yes: "Yes, clear it",
        no: "No, keep it",
        onYes: () => {
          squares.fill(null);
          paint();
          say("All clear. Start a new pattern.");
        }
      });
    });

    get("#pattern-save").addEventListener("click", () => {
      if (!squares.some(Boolean)) {
        say("Your pattern is empty. Colour some squares first, then save it.");
        return;
      }
      savePicture(
        cloth,
        "my-pattern.png",
        () => {
          const isNew = changedSinceStar;
          changedSinceStar = false;
          if (isNew) storage.finishCreation("pattern");
          say(
            "Your cloth is saving as my-pattern.png. Look in Downloads." +
              (isNew ? " You earned 1 star!" : "")
          );
        },
        () => say("Sorry, the pattern did not save. Please try again.")
      );
    });

    paint();
  }

  // ---------- Story Starter ----------

  function setUpStory() {
    const MOST_STORIES = 20; // keeps well inside the space browsers allow
    const box = get("#story-text");
    const starterText = get("#story-starter");
    const message = get("#story-message");
    const list = get("#saved-stories");
    const emptyButton = get("#story-empty");

    let { starter, text, editing } = storage.load().storyDraft;
    let saveTimer = null;

    function say(words) {
      message.textContent = words;
    }

    function newStarter() {
      const ideas = data.storyStarters;
      let next;
      do {
        next = `One day, ${pick(ideas.characters)} was ${pick(ideas.places)}. Suddenly, ${pick(ideas.problems)}.`;
      } while (next === starter);
      return next;
    }

    // Keeps unfinished writing safe if the page is refreshed or closed.
    function saveDraft() {
      clearTimeout(saveTimer);
      saveTimer = null;
      storage.saveStoryDraft({ starter, text: box.value, editing });
    }

    function setBox(newStarterText, newText, newEditing) {
      starter = newStarterText;
      editing = newEditing;
      box.value = newText;
      show();
      saveDraft();
    }

    function show() {
      starterText.textContent = starter;
      get("#story-save").textContent = editing ? "Save my changes" : "Save my story";
      emptyButton.setAttribute("aria-disabled", String(box.value === "" && !editing));
    }

    function showSaved() {
      const stories = storage.load().stories;
      get("#no-stories").hidden = stories.length > 0;
      list.replaceChildren(
        ...stories.map((story) => {
          const change = el("button", { className: "button", type: "button" }, "Change it");
          const remove = el("button", { className: "button", type: "button" }, "Delete it");
          change.addEventListener("click", () => openStory(story));
          remove.addEventListener("click", () => {
            askFirst(remove, {
              question: "Delete this story for ever?",
              yes: "Yes, delete it",
              no: "No, keep it",
              onYes: () => {
                storage.deleteStory(story.id);
                // The writing in the box survives, but as a new story.
                if (editing === story.id) setBox(starter, box.value, "");
                showSaved();
                say("Story deleted.");
                get("#saved-title").focus();
              }
            });
          });
          return el(
            "li",
            {},
            el(
              "details",
              { className: "saved-story" },
              // el() adds words as plain text, so a child's writing is never treated as code.
              el("summary", {}, firstWords(story.text)),
              el("p", { className: "saved-starter" }, story.starter),
              el("p", { className: "saved-text" }, story.text),
              el("div", { className: "button-row" }, change, remove)
            )
          );
        })
      );
    }

    function firstWords(words) {
      const start = words.trim().split(/\s+/).slice(0, 6).join(" ");
      return start.length > 40 ? start.slice(0, 40) + "…" : start + " …";
    }

    function openStory(story) {
      // Never throw away writing that is waiting in the box.
      if (box.value.trim() !== "" && editing !== story.id) {
        say("There is writing in the box. Save it or empty the box first.");
        message.scrollIntoView({ block: "center" });
        return;
      }
      if (editing !== story.id) setBox(story.starter, story.text, story.id);
      say("Your story is back in the box. Change it, then save.");
      box.focus();
    }

    box.addEventListener("input", () => {
      show();
      // Wait for a short pause in typing, so slow phones do not save on every letter.
      clearTimeout(saveTimer);
      saveTimer = setTimeout(saveDraft, 400);
    });
    window.addEventListener("pagehide", () => {
      if (saveTimer !== null) saveDraft();
    });

    get("#story-new").addEventListener("click", () => {
      starter = newStarter();
      show();
      saveDraft();
    });

    get("#story-save").addEventListener("click", () => {
      const writing = box.value.trim();
      if (writing === "") {
        say("The box is empty. Write one sentence to begin.");
        box.focus();
        return;
      }
      const stories = storage.load().stories;
      const isNew = !stories.some((story) => story.id === editing);
      if (isNew && stories.length >= MOST_STORIES) {
        say(`You have ${MOST_STORIES} saved stories, so the shelf is full. Delete one to make room.`);
        return;
      }
      storage.saveStory({ id: isNew ? String(Date.now()) : editing, starter, text: writing });
      if (isNew) storage.finishCreation("story");
      setBox(newStarter(), "", "");
      showSaved();
      say(
        (isNew ? "Story saved! You earned 1 star. " : "Your changes are saved. ") +
          (storage.isAvailable()
            ? "Find it under “My saved stories”."
            : "This browser is not saving, so your story will go when you leave this page.")
      );
    });

    emptyButton.addEventListener("click", () => {
      if (isOff(emptyButton)) return;
      askFirst(emptyButton, {
        question: editing
          ? "Stop changing this story? The saved copy will stay the same."
          : "Empty the box? Your writing will be lost.",
        yes: "Yes, empty it",
        no: "No, keep writing",
        onYes: () => {
          setBox(starter, "", "");
          say("The box is empty and ready.");
        }
      });
    });

    if (!starter) starter = newStarter();
    box.value = text;
    show();
    showSaved();
  }

  // ---------- Choosing a tool ----------

  function showToolFromAddress() {
    const names = ["draw", "pattern", "story"];
    const wanted = window.location.hash.slice(1);
    // Other addresses, such as #main from the skip link, change nothing.
    if (wanted !== "" && !names.includes(wanted)) return;
    const name = wanted || "draw";
    names.forEach((item) => {
      get("#panel-" + item).hidden = item !== name;
      const link = get(`.tool-nav a[href="#${item}"]`);
      if (item === name) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
  }

  setUpDrawing();
  setUpPattern();
  setUpStory();
  showToolFromAddress();
  window.addEventListener("hashchange", showToolFromAddress);
})();
