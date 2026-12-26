/*
  friends.js: the colourful characters, and the "Pause movement" button.
  Each character is a small drawing (SVG) made for this site. The class names that
  start with "f-" mark the parts that move. The movement itself is in friends.css.

  To show one in a page, write: <div class="friend" data-friend="tortoise"></div>
*/
(function () {
  "use strict";

  const { storage } = BrightSpark;
  const { el } = BrightSpark.ui;

  // Two round eyes that can blink. x and y are the middle of the left eye.
  function eyes(x, y, gap) {
    return `<g class="f-eyes">
      <circle cx="${x}" cy="${y}" r="9" fill="#fff"/><circle cx="${x + gap}" cy="${y}" r="9" fill="#fff"/>
      <circle cx="${x + 2}" cy="${y + 1}" r="5" fill="#1e2a5e"/><circle cx="${x + gap + 2}" cy="${y + 1}" r="5" fill="#1e2a5e"/>
    </g>`;
  }

  const DRAWINGS = {
    tortoise: `
      <path d="M36 142 L14 150 L36 154 Z" fill="#4fa36f"/>
      <g fill="#3d8a5b">
        <rect class="f-step" x="44" y="138" width="26" height="40" rx="11"/>
        <rect class="f-step f-other" x="108" y="138" width="26" height="40" rx="11"/>
      </g>
      <g class="f-nod">
        <path d="M134 140 Q162 132 160 96" fill="none" stroke="#4fa36f" stroke-width="26" stroke-linecap="round"/>
        <circle cx="160" cy="84" r="29" fill="#4fa36f"/>
        ${eyes(154, 78, 21)}
        <path d="M154 95 Q166 107 178 95" fill="none" stroke="#1e2a5e" stroke-width="4" stroke-linecap="round"/>
      </g>
      <path d="M28 144 A64 66 0 0 1 156 144 Z" fill="#b93a1b"/>
      <g fill="#ffb92e">
        <path d="M78 92 H106 L116 114 L92 132 L68 114 Z"/>
        <path d="M62 98 L54 118 L38 122 Q44 104 62 98 Z"/>
        <path d="M122 98 L130 118 L146 122 Q140 104 122 98 Z"/>
      </g>
      <rect x="22" y="136" width="140" height="16" rx="8" fill="#8f1d52"/>`,

    parrot: `
      <g class="f-bob">
        <path d="M78 136 L34 188 L62 184 L72 196 L104 146 Z" fill="#b93a1b"/>
        <path d="M84 140 L62 184 L72 196 L104 146 Z" fill="#8f1d52"/>
        <path d="M100 154 V174 M120 154 V174" stroke="#ffb92e" stroke-width="7" stroke-linecap="round"/>
        <ellipse cx="102" cy="112" rx="42" ry="50" fill="#0f9460"/>
        <ellipse cx="116" cy="120" rx="25" ry="35" fill="#ffb92e"/>
        <path d="M106 34 Q92 8 80 16 Q90 24 92 42 Z M118 32 Q116 4 102 6 Q106 18 106 36 Z" fill="#8f1d52"/>
        <circle cx="116" cy="62" r="34" fill="#0f9460"/>
        <path d="M146 54 Q184 56 164 92 Q158 80 142 78 Z" fill="#b93a1b"/>
        ${eyes(112, 56, 23)}
        <g class="f-wing"><path d="M92 86 Q32 84 36 146 Q50 142 56 150 Q66 142 74 146 Q100 132 92 86 Z" fill="#3566b8"/>
        <path d="M54 118 Q66 122 74 112" fill="none" stroke="#eaf5f6" stroke-width="5" stroke-linecap="round"/></g>
      </g>`,

    drum: `
      <path d="M84 170 V186 M116 170 V186" stroke="#1e2a5e" stroke-width="9" stroke-linecap="round"/>
      <g class="f-bob">
        <path class="f-wave" d="M66 104 Q36 104 26 74" fill="none" stroke="#ffb92e" stroke-width="12" stroke-linecap="round"/>
        <g class="f-beat">
          <path d="M134 104 Q166 108 172 74" fill="none" stroke="#ffb92e" stroke-width="12" stroke-linecap="round"/>
          <path d="M172 76 Q178 40 150 28" fill="none" stroke="#7a4526" stroke-width="8" stroke-linecap="round"/>
        </g>
        <path d="M42 46 Q54 92 72 112 Q54 128 44 166 H156 Q146 128 128 112 Q146 92 158 46 Z" fill="#b93a1b"/>
        <path d="M74 120 L62 162 M92 120 L86 162 M108 120 L114 162 M126 120 L138 162" stroke="#eaf5f6" stroke-width="4" stroke-linecap="round"/>
        <rect x="64" y="108" width="72" height="12" rx="6" fill="#ffb92e"/>
        <ellipse cx="100" cy="166" rx="57" ry="11" fill="#8f1d52"/>
        <ellipse cx="100" cy="44" rx="59" ry="15" fill="#8f1d52"/>
        <ellipse cx="100" cy="41" rx="52" ry="11" fill="#fff"/>
        ${eyes(83, 76, 32)}
        <path d="M88 92 Q100 106 112 92 Z" fill="#fff"/>
      </g>`,

    goat: `
      <g fill="#7a4526">
        <rect x="68" y="150" width="17" height="38" rx="7"/><rect x="115" y="150" width="17" height="38" rx="7"/>
      </g>
      <ellipse cx="100" cy="146" rx="44" ry="32" fill="#a9673a"/>
      <ellipse cx="100" cy="154" rx="24" ry="20" fill="#fbe8c8"/>
      <g class="f-nod">
        <path d="M82 52 Q70 34 76 12 M118 52 Q130 34 124 12" fill="none" stroke="#4a5480" stroke-width="11" stroke-linecap="round"/>
        <g class="f-ear"><ellipse cx="50" cy="76" rx="24" ry="11" transform="rotate(-18 50 76)" fill="#7a4526"/></g>
        <g class="f-ear f-right"><ellipse cx="150" cy="76" rx="24" ry="11" transform="rotate(18 150 76)" fill="#7a4526"/></g>
        <path d="M90 124 L100 148 L110 124 Z" fill="#7a4526"/>
        <ellipse cx="100" cy="84" rx="35" ry="42" fill="#a9673a"/>
        <ellipse cx="100" cy="108" rx="24" ry="19" fill="#fbe8c8"/>
        ${eyes(85, 76, 30)}
        <path d="M94 100 L100 106 L106 100 M100 106 V112 M88 113 Q100 123 112 113" fill="none" stroke="#1e2a5e" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <circle cx="100" cy="150" r="9" fill="#ffb92e" stroke="#1e2a5e" stroke-width="3"/>`,

    bean: `
      <g class="f-sway">
        <path d="M100 116 Q92 84 102 52" fill="none" stroke="#0b7348" stroke-width="9" stroke-linecap="round"/>
        <path d="M100 58 Q54 62 42 22 Q90 12 100 58 Z" fill="#4fa36f"/>
        <path d="M102 58 Q108 10 160 22 Q150 66 102 58 Z" fill="#0f9460"/>
        <path d="M58 32 Q82 38 96 54 M144 32 Q120 38 108 54" fill="none" stroke="#eaf5f6" stroke-width="4" stroke-linecap="round"/>
      </g>
      <path d="M52 122 H148 L136 188 H64 Z" fill="#b93a1b"/>
      <rect x="44" y="106" width="112" height="22" rx="8" fill="#ffb92e"/>
      ${eyes(84, 146, 31)}
      <path d="M88 163 Q100 176 112 163" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,

    hen: `
      <path d="M86 164 V186 M114 164 V186 M76 188 H96 M104 188 H124" stroke="#ffb92e" stroke-width="7" stroke-linecap="round"/>
      <g class="f-bob">
        <path d="M60 110 Q14 104 18 58 Q42 62 50 78 Q54 62 66 62 Q74 90 78 104 Z" fill="#8f1d52"/>
        <path d="M44 116 Q44 172 104 172 Q158 168 150 104 L128 72 Q96 104 44 116 Z" fill="#a9673a"/>
        <g class="f-nod">
          <path d="M118 34 Q112 14 126 18 Q132 4 142 16 Q156 12 152 34 Z" fill="#b93a1b"/>
          <circle cx="134" cy="58" r="32" fill="#a9673a"/>
          <path d="M160 52 L188 64 L160 74 Z" fill="#ffb92e"/>
          <path d="M150 74 Q166 84 156 98 Q144 96 144 78 Z" fill="#b93a1b"/>
          ${eyes(126, 52, 22)}
        </g>
        <g class="f-wing"><path d="M112 118 Q74 104 58 128 Q74 154 104 148 Q118 138 112 118 Z" fill="#fbe8c8"/></g>
      </g>`,

    fish: `
      <g fill="none" stroke="#3566b8" stroke-width="5">
        <circle cx="180" cy="62" r="8"/><circle cx="168" cy="34" r="6"/>
      </g>
      <g class="f-bob">
        <g class="f-tail"><path d="M58 108 L14 66 Q28 108 14 150 Z" fill="#b93a1b"/></g>
        <path d="M86 70 Q104 34 134 48 L132 76 Z M92 144 Q104 172 126 162 L124 138 Z" fill="#b93a1b"/>
        <path d="M44 108 Q78 58 122 62 Q166 68 174 108 Q166 148 122 154 Q78 158 44 108 Z" fill="#ffb92e"/>
        <path d="M84 78 Q100 108 84 140 M104 68 Q122 108 104 148" fill="none" stroke="#8f1d52" stroke-width="7" stroke-linecap="round"/>
        ${eyes(130, 94, 22)}
        <path d="M136 120 Q148 132 160 120" fill="none" stroke="#1e2a5e" stroke-width="4" stroke-linecap="round"/>
      </g>`,

    butterfly: `
      <g class="f-flap">
        <path d="M96 96 Q40 20 20 66 Q10 110 96 106 Z M96 106 Q30 116 46 156 Q74 178 96 110 Z" fill="#ffb92e"/>
        <path d="M104 96 Q160 20 180 66 Q190 110 104 106 Z M104 106 Q170 116 154 156 Q126 178 104 110 Z" fill="#ffb92e"/>
        <g fill="#8f1d52"><circle cx="50" cy="74" r="13"/><circle cx="150" cy="74" r="13"/></g>
        <g fill="#fff"><circle cx="64" cy="140" r="9"/><circle cx="136" cy="140" r="9"/></g>
      </g>
      <path d="M96 76 Q90 54 76 48 M104 76 Q110 54 124 48" fill="none" stroke="#3566b8" stroke-width="5" stroke-linecap="round"/>
      <rect x="91" y="72" width="18" height="76" rx="9" fill="#3566b8"/>`
  };

  /*
    Puts a drawing inside an element. innerHTML is safe here because the drawings
    are fixed text from this file. Nothing a child types ever comes this way.
  */
  function draw(place, name) {
    if (!DRAWINGS[name]) return;
    place.innerHTML = `<svg viewBox="0 0 200 200" aria-hidden="true" focusable="false">${DRAWINGS[name]}</svg>`;
  }

  // For other scripts. Uses the emoji if there is no drawing with this name.
  function make(name, emoji) {
    if (!DRAWINGS[name]) return el("span", { ariaHidden: "true" }, emoji);
    const friend = el("span", { className: "friend", ariaHidden: "true" });
    draw(friend, name);
    return friend;
  }

  document.querySelectorAll("[data-friend]").forEach((place) => draw(place, place.dataset.friend));

  // ---------- Pause movement ----------

  const button = document.querySelector("#motion-button");

  function showMovement() {
    const still = storage.load().still;
    document.documentElement.classList.toggle("is-still", still);
    button.textContent = still ? "Start movement" : "Pause movement";
  }

  button.addEventListener("click", () => storage.setStill(!storage.load().still));
  document.querySelector(".play-bar").hidden = false;
  showMovement();
  document.addEventListener("progresschange", showMovement);
  window.addEventListener("storage", showMovement);
  window.addEventListener("pageshow", showMovement);

  BrightSpark.friends = { make };
})();
