<p align="center">
  <img src="assets/logo.svg" width="260">
</p>

Here is the updated **README.md** including the new behavior where the app concatenates multiple API summaries to create longer articles, and falls back to a local `articles.json` file containing long texts if the API fails.  
This version replaces the previous README and reflects the final architecture of your Typing Test project.

---

# 📄 README.md — Typing Test Web Application

## 1. Overview
This Typing Test application provides a long-form text for users to copy, measures typing speed and accuracy, and displays detailed results. The system fetches multiple article summaries from a public API, concatenates them to create a longer text, and falls back to a local JSON file containing long articles if the API request fails. The app includes a timer, a large typing area, WPM and accuracy calculations, a results history panel, and a dark/light theme toggle.

---

## 2. Features
- Fetches **multiple summaries** from the Spaceflight News API and **concatenates** them into a long article (200–400+ words).
- If the API fails, loads a random long article from a local `articles.json` file.
- Displays the article text and word count.
- Provides a large typing area for comfortable long-text typing.
- 60‑second countdown timer.
- START, REDO, RESET, and CHECK controls.
- Word‑by‑word comparison:
  - Correct words → blue  
  - Incorrect words → red
- WPM (Words Per Minute) calculation.
- Accuracy percentage calculation.
- Results displayed in the typing area space.
- Results history panel.
- Dark/light theme toggle.

---

## 3. Actors
- **User** — Reads the article, starts the test, types, checks results, and reviews history.
- **System** — Fetches article text, manages timer, compares typed text, calculates metrics, and stores history entries.

---

## 4. Preconditions
- The user has loaded the page in a modern browser.
- The system attempts to fetch articles from:
  ```
  https://api.spaceflightnewsapi.net/v4/articles/?limit=20
  ```
- If the API fails, the system loads:
  ```
  articles.json
  ```
- Typing area is disabled until START is pressed.
- START is disabled until the article text is fully loaded.

---

## 5. Main Flow
1. User opens the page.
2. System fetches 20 articles from the Spaceflight News API.
3. System randomly selects 2–3 summaries and concatenates them with line breaks.
4. If the API fails, system loads a random long article from `articles.json`.
5. System displays:
   - Article text
   - Word count
   - Disabled typing area
   - START button (enabled once text is loaded)
   - Timer set to 60 seconds
6. User clicks **START**.
7. System:
   - Clears the typing area
   - Enables typing
   - Focuses the cursor
   - Starts the 60‑second countdown
8. User types the article text.
9. When the timer reaches zero, typing is disabled.
10. User clicks **CHECK**.
11. System:
    - Compares each typed word with the original
    - Colors correct words blue and incorrect words red
    - Calculates:
      - Total typed words
      - Correct words
      - WPM
      - Accuracy percentage
    - Displays the result in the typing area space
    - Adds an entry to the results history panel

---

## 6. Alternative Flows
- **API fails**  
  System loads a random long article from `articles.json`.
- **User clicks CHECK before START**  
  System displays “No words typed.”
- **User finishes early**  
  User may click CHECK at any time; WPM is based on actual elapsed time.

---

## 7. Postconditions
- User sees:
  - Colored evaluation of typed text
  - WPM
  - Accuracy percentage
- A new entry is added to the history list.

---

## 8. Functional Requirements
- Fetch multiple article summaries from the Spaceflight News API.
- Concatenate summaries to create long-form text.
- Load fallback long articles from `articles.json` if API fails.
- Display article text and word count.
- Provide a 60-second countdown timer.
- Enable/disable typing area based on test state.
- Compare typed text with original text word-by-word.
- Color correct words blue and incorrect words red.
- Compute and display:
  - Total typed words
  - Correct words
  - WPM
  - Accuracy percentage
- Maintain a results history panel.
- Provide dark/light theme toggle.

---

## 9. Non-Functional Requirements
- Responsive layout suitable for laptop screens.
- Large article and typing areas for comfortable reading and typing.
- Clear visual hierarchy and color contrast.
- Fast loading and minimal dependencies.
- Works in modern browsers (Chrome, Edge, Firefox).

---

## 10. Button Behavior

### START
- Clears the typing area.
- Enables typing.
- Starts the 60-second timer.
- Does **not** fetch a new article.
- Shows the typing area.

### REDO
- Clears the typing area.
- Keeps the same article.
- Resets and restarts the 60-second timer.
- Enables typing.
- Shows the typing area.

### RESET
- Clears the typing area.
- Resets the timer to 60 seconds.
- Disables typing.
- Fetches a **new** concatenated article from the API (or fallback).
- Does **not** start the timer automatically.

### CHECK
- Compares typed text with the original article.
- Colors correct words blue and incorrect words red.
- Calculates:
  - Total typed words
  - Correct words
  - WPM
  - Accuracy percentage
- Displays results in the typing area space.
- Adds an entry to the history panel.

---

## 11. WPM and Accuracy Calculation

### Elapsed time
Measured from when START or REDO is pressed until CHECK is pressed (or timer ends).

### WPM
\[
\text{WPM} = \frac{\text{typed words}}{\text{elapsed seconds} / 60}
\]

### Accuracy
\[
\text{Accuracy} = \frac{\text{correct words}}{\text{typed words}} \times 100\%
\]

If the timer was never started properly, the app assumes 60 seconds.

---

## 12. Theme Toggle
- Button: **Dark mode / Light mode**
- Toggles a `dark` class on `<body>`.
- Colors and backgrounds adapt using CSS variables.

---

## 13. Fallback Article File
If the API fails, the app loads a random long article from:

```
articles.json
```

This file contains 10 articles, each 200–260 words, ensuring the typing test always has long text available.

---

## 14. How to Run
1. Open the project folder in VS Code.
2. Install the **Live Server** extension.
3. Right‑click `index.html` → **Open with Live Server**.
4. The app opens in your browser at:
   ```
   http://127.0.0.1:5500/
   ```
5. Wait for the article to load.
6. Click **START** to begin typing.

---
