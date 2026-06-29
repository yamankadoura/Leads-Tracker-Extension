# 📌 Quick Leads Tracker (Chrome Extension)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![Chrome Extensions](https://img.shields.io/badge/Chrome_Extension-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)

A lightweight, productivity-focused **Google Chrome Extension** built to help users quickly save URLs and snippets for later. Whether you are job hunting, researching a topic, or collecting design inspiration, this tool allows you to save your current active tab with a single click and stores the data locally in your browser.

---
## 📸 Demo
![Leads Tracker runing example](./assets/run_example.gif)

## ✨ Features

- 📑 **Save Current Tab:** Uses the `chrome.tabs` API to instantly grab and save the URL of the webpage you are currently viewing.
- ✏️ **Manual Input:** Allows you to manually type or paste links and notes.
- 💾 **Persistent Storage:** Utilizes HTML5 `localStorage` so your leads remain saved even if you close the browser or restart your computer.
- ↩️ **Undo Functionality:** Quickly remove the last saved item if you made a mistake.
- 🗑️ **Safe Delete:** Clear your entire list with a built-in safety confirmation prompt to prevent accidental data loss.
- 🎨 **Modern UI:** Built with a clean, responsive layout utilizing CSS Grid.

---

## 🛠 Technologies Used

- **HTML5 & CSS3** (Custom UI, Grid layout, Flexbox)
- **Vanilla JavaScript** (ES6, Array Manipulation, Template Literals)
- **Chrome Developer APIs** (Manifest V3, `chrome.tabs.query`)
- **Web Storage API** (`localStorage`)

---

## 💻 How to Install & Test Locally

Because this is a browser extension, it cannot be hosted on a standard website. Follow these steps to install it in your own Chrome browser:

1. **Clone the repository:**
  ```bash
   git clone [https://github.com/yamankadoura/Leads-Tracker-Extension.git](https://github.com/yamankadoura/Leads-Tracker-Extension.git)
  ```
2. **Open Google Chrome and navigate to chrome://extensions/.**

3. **In the top right corner, turn on Developer mode.**

4. **Click the Load unpacked button in the top left.**

5. **Select the cloned Leads-Tracker-Extension folder.**

6. **The extension is now installed! Click the puzzle piece icon 🧩 in your Chrome toolbar to pin it and start saving leads.**


## Project Structure
```text
Leads-Tracker-Extension/
│
├── manifest.json
├── index.html
├── index.css
├── index.js
├── README.md
│
└── assets/
    ├── icon.png
    └── screenshot.png
```