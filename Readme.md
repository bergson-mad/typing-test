<p align="center">
<img src="assets/logo.svg" width="260">
</p>

<p align="center">
<img src="https://img.shields.io/badge/status-active-brightgreen">
<img src="https://img.shields.io/badge/license-MIT-blue">
<img src="https://img.shields.io/badge/made%20with-HTML%20%7C%20CSS%20%7C%20JavaScript-yellow">
<img src="https://img.shields.io/badge/live%20demo-coming%20soon-lightgrey">
<img src="https://img.shields.io/badge/version-1.0.0-purple">
</p>

📘 Overview
This Typing Test application provides a long-form text for users to copy, measures typing speed and accuracy, and displays detailed results. The system fetches multiple article summaries from a public API, concatenates them to create a longer text, and falls back to a local JSON file containing long articles if the API request fails.

The app includes:

A large article display area

A large typing area

A 60‑second timer

Word‑by‑word accuracy coloring

WPM and accuracy calculations

A results history panel

A dark/light theme toggle

✨ Features
Fetches multiple summaries from the Spaceflight News API and concatenates them into a long article (200–400+ words).

If the API fails, loads a random long article from a local articles.json file.

Displays article text and word count.

Large typing area for comfortable long-text typing.

60‑second countdown timer.

START, REDO, RESET, and CHECK controls.

Word‑by‑word comparison:

Correct words → blue

Incorrect words → red

WPM (Words Per Minute) calculation.

Accuracy percentage calculation.

Results displayed in the typing area space.

Results history panel.

Dark/light theme toggle.

🖼️ Screenshots
Add your own screenshots here after running the app.

Code
/assets/screenshot-1.png
/assets/screenshot-2.png
Example placeholder:

<p align="center">
<img src="assets/screenshot-placeholder.png" width="600">
</p>

📂 Project Structure
Code
/typing-test
   index.html
   style.css
   script.js
   articles.json
   README.md
   /assets
      logo.svg
      screenshot-1.png
      screenshot-2.png
🚀 How to Run Locally
1. Clone the repository
Code
git clone https://github.com/yourusername/typing-test.git
cd typing-test
2. Open the project in VS Code
Code
code .
3. Install Live Server (recommended)
In VS Code:

Go to Extensions

Search for Live Server

Install it

4. Run the app
Right‑click index.html → Open with Live Server

Your browser will open at:

Code
http://127.0.0.1:5500/
🌐 Deployment (GitHub Pages)
Push your project to GitHub

Go to Settings → Pages

Choose branch: main

Choose folder: /root

Save

GitHub will generate a live URL like:

Code
https://yourusername.github.io/typing-test/
Update the badge in the README once deployed.

🧠 How It Works
🔹 Article Loading
The app fetches:

Code
https://api.spaceflightnewsapi.net/v4/articles/?limit=20
Then:

Randomizes the list

Selects 2–3 summaries

Concatenates them with line breaks

Produces a long article for typing practice

If the API fails, the app loads a random long article from articles.json.

🔹 Timer
A 60‑second countdown starts when the user presses START or REDO.

🔹 Word‑by‑Word Comparison
When the user presses CHECK, the app:

Splits typed text into words

Splits original text into words

Compares each word by index

Colors:

Blue → correct

Red → incorrect

🔹 WPM Calculation
WPM
=
typed words
elapsed seconds
/
60
Elapsed time is measured from START until CHECK.

🔹 Accuracy Calculation
Accuracy
=
correct words
typed words
×
100
%
🔹 Results History
Each test adds an entry to the history panel:

Code
[18:42:10] Typed: 245, Correct: 210, WPM: 52.3, Accuracy: 85.7%
🧩 Buttons Behavior
START
Clears typing area

Enables typing

Starts timer

Does not fetch new article

REDO
Clears typing area

Keeps same article

Restarts timer

RESET
Clears typing area

Resets timer

Fetches new article

Does not start timer

CHECK
Compares typed text

Colors correct/incorrect words

Calculates WPM + accuracy

Shows results in typing area

Adds entry to history

🌓 Theme Toggle
Toggles between light and dark mode

Uses CSS variables for smooth transitions

📜 License
This project is licensed under the MIT License.

🤝 Contributing
Contributions are welcome!

Fork the repository

Create a new branch

Commit your changes

Open a pull request

🙌 Credits
Spaceflight News API for article summaries
