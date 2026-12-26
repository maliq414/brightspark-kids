# BrightSpark Kids

A learning website for children aged 5 to 12, with games, drawing, patterns and stories. It uses only HTML, CSS and JavaScript. There is nothing to install or build, and it works offline.

## Run the site

**The quick way:** double-click `index.html`.

**With Live Server in VS Code:**

1. Install the "Live Server" extension.
2. Open this folder in VS Code.
3. Right-click `index.html` and choose **Open with Live Server**.

Stars are saved separately for each way of opening the site, so the two will show different numbers. If stars do not carry over between pages when you double-click, use Live Server. Some browsers limit saving for files opened directly.

## Folder guide

| File | What it does |
|---|---|
| `index.html` | Home and the activity of the day |
| `learn.html` | Maths Quest, Word Builder, Memory Match, Quick Quiz and Market Money |
| `create.html` | Draw, Pattern Maker and Story Starter |
| `stories.html` | Story reader with questions |
| `progress.html` | Stars, badges, the certificate to print and reset |
| `parents.html` | Information for parents and teachers |
| `css/style.css` | Colours, layout, buttons and other shared parts |
| `css/pages.css` | Styles for one page at a time |
| `css/friends.css` | The moving characters and the Stories scene |
| `js/data.js` | **All the content: questions, words, stories, badges and more** |
| `js/storage.js` | Saves, loads and resets progress |
| `js/main.js` | Menu, star counter and code shared by the other scripts |
| `js/friends.js` | The character drawings and **Pause movement** |
| `js/music.js` | The tune and **Play music** |
| `js/games.js` | The five learning games |
| `js/studio.js` | The three creative tools |
| `js/stories.js` | Story reader and "Read to me" |
| `js/progress.js` | The My stars page |

Each page loads `data.js`, `storage.js`, `main.js`, `friends.js` and `music.js` in that order, then its own script. Keep that order, because each file uses the ones before it.

## Before you share the site

Check that these details in `parents.html` are still right:

- who made the site
- the contact email
- the web host (GitHub Pages) and the link to its privacy statement

Ask a teacher to check the quiz questions and stories too.

## Add your own content

All content is in `js/data.js`. Three things to remember:

- Put a comma after each item in a list.
- Keep the straight quote marks `"` around words. Inside a sentence, use curly ones: “like this”.
- If a page goes blank after a change, press F12 and open **Console**. It shows the line with the mistake.

### Add a quiz question

Find `quiz:`, choose an age group and paste this at the top of its list:

```js
{
  text: "Which bird is the largest in the world?",
  answer: "Ostrich",
  others: ["Parrot", "Hen"],
  hint: "It cannot fly, but it runs very fast.",
  why: "The ostrich is the largest living bird."
},
```

The site mixes up the answers. Give two wrong answers, and make sure the hint does not contain the right one.

### Add a word

Find `words:` and add a line to an age group. Use 3 to 8 small letters and no spaces:

```js
{ word: "cup", clue: "you drink water from it" },
```

### Add a story

Find `stories:` and paste this at the top of the list:

```js
{
  id: "lost-kite",
  title: "Efe and the Lost Kite",
  picture: "🪁",
  friend: "butterfly",
  about: "The wind has taken something special.",
  paragraphs: [
    "Efe’s kite flew over the wall and out of sight.",
    "A neighbour found it and brought it back. Efe said thank you."
  ],
  questions: [
    {
      text: "What did Efe lose?",
      answer: "A kite",
      others: ["A shoe", "A book"],
      hint: "The wind carried it over the wall.",
      why: "The kite flew over the wall."
    },
    {
      text: "Who found it?",
      answer: "A neighbour",
      others: ["A teacher", "A goat"],
      hint: "This person lives nearby.",
      why: "A neighbour brought it back."
    },
    {
      text: "What did Efe say?",
      answer: "Thank you",
      others: ["Go away", "Good night"],
      hint: "It is a polite thing to say when someone helps you.",
      why: "Efe thanked the neighbour."
    }
  ],
  lesson: "A small kindness can make someone’s day.",
  makeYourOwn: "design a kite on paper."
},
```

The `id` must be different for every story. Use small letters and hyphens only.

`friend` is the moving character. Choose `tortoise`, `parrot`, `drum`, `goat`, `bean`, `butterfly`, `hen` or `fish`. If you leave the line out, the emoji in `picture` shows instead.

### Add something to the market stalls

Find `market:` and add a line under `things:`

```js
{ one: "a melon", many: "melons", picture: "🍈" },
```

The game chooses the price.

### Add a badge

Find `badges:` and add a line:

```js
{ name: "Super Star", picture: "🚀", how: "Earn 50 stars.", count: "stars", needed: 50 },
```

`count` is what to count, and `needed` is how many. You can count:

| `count` | What it counts |
|---|---|
| `stars` | All stars |
| `daily` | Days with a finished daily activity |
| `maths`, `words`, `memory`, `quiz`, `market` | Finished rounds of that game |
| `drawing`, `pattern` | Saved pictures or patterns |
| `art` | Saved pictures and patterns together |
| `story` | Stories the child has written and saved |
| `storiesRead` | Different stories finished in the story reader |

### Add an activity of the day

Find `activities:` and copy one of the items. One activity shows each day, then the list repeats.

## Change the name or colours

- **Name:** change `siteName` at the top of `js/data.js`. The same name is also written in each HTML file, for browsers with JavaScript turned off. Use Find and Replace there too.
- **Colours:** change the values at the top of `css/style.css`. Keep text easy to read, with a contrast of at least 4.5 to 1.

## Music and movement

- Music starts only when someone presses **Play music**. If it was left on, it starts again on the next page after one tap, because browsers do not allow sound before that.
- To change the loudness, find `VOLUME` in `js/music.js`. To change the tune, edit the notes in `MELODY`.
- The characters do not move if the device is set to reduce motion.

## How saving works

- Progress is kept in the browser's `localStorage`, on that device only.
- If saving is blocked, the site still works. Progress lasts until the child leaves the page, and a note explains this.
- Everyone using the same browser shares one set of stars and stories.
- **Remove everything** on the My stars page deletes it all, except pictures already in Downloads.

## Known limits

- Drawings and patterns are lost when the page closes, unless the child saves them.
- "Read to me" prefers voices stored on the device, because they work offline. Some names may sound wrong. Microsoft Edge also offers Nigerian English voices, but they need the internet, and the story's words are sent to Microsoft. To prefer them, find `chooseVoice` in `js/stories.js` and change `voice.localService ? 10 : 0` to `voice.localService ? 1 : 0`.
- As "Read to me" speaks, each word lights up. Some voices do not report their words, and then the whole sentence lights up instead.
- After the first badge, printing the My stars page prints only the certificate.
- Emoji look different on each device, and older phones may not show the newest ones.
- Naira prices are made up to give easy sums.
