# Web Basics Quiz

An interactive quiz app built with plain HTML, CSS and JavaScript. It asks 10 multiple-choice questions on HTML, CSS and JavaScript, gives instant feedback on each answer, tracks your score and shows a final review.

## Features

- 10 questions, 4 options each
- 30-second countdown per question, with a shrinking progress bar
- Timer and bar turn red at 10 seconds or less
- Instant feedback: the correct option turns green, a wrong pick turns red
- Question is marked wrong automatically when time runs out
- Live score and "Question X of 10" progress
- Final screen with score, verdict and a review of every answer
- Try again button to restart
- Keyboard support: press `1`-`4` to answer, `Enter` to continue
- Light and dark mode (follows your system setting)
- Responsive layout for phones and desktops

## Project structure

```
quiz-app/
├── index.html   # Page structure: start, quiz and result screens
├── style.css    # Layout, colors, feedback states, dark mode
├── script.js    # Questions, timer, scoring and event handling
└── README.md
```

## How to run

1. Keep the three files in the same folder.
2. Open `index.html` in any modern browser.

No build step, server or dependencies are needed.

## Customizing

All settings are at the top of `script.js`.

**Change the time per question**

```js
const TIME_LIMIT = 30; // seconds per question
const LOW_TIME = 10;   // timer turns red at or below this
```

**Add or edit questions**

Each question is an object in the `QUESTIONS` array: `q` is the question text, `o` is the list of options and `a` is the index of the correct option (starting at 0).

```js
{ q: "Which tag creates a hyperlink?", o: ["<a>", "<link>", "<href>", "<url>"], a: 0 }
```

If you change the number of questions, also update the "10 questions" text in `index.html`.

## How it works

| Concept | Where |
| --- | --- |
| Question rendering | `renderQuestion()` builds the options with `createElement` |
| Timer | `startTimer()` / `updateTimer()` use `setInterval` against an end timestamp, so the countdown stays accurate |
| Answer evaluation | `handleAnswer()` locks the question, updates the score and colors the options |
| Navigation | `nextQuestion()` moves on or calls `showResult()` |
| Event handling | One delegated click listener on the options list, plus button and keyboard listeners |
| Score management | State variables `index`, `score` and `answers` |

## Skills practiced

HTML, CSS, JavaScript, event handling, DOM manipulation, score management.
