# 🧮 AH CALC — A Sleek, Dark-Themed JavaScript Calculator

<div align="center">

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)
![License](https://img.shields.io/badge/License-Unlicensed-lightgrey?style=for-the-badge)
![Status](https://img.shields.io/badge/Status-Active-success?style=for-the-badge)

**A minimalist, neon-accented calculator built with pure HTML, CSS & JavaScript — no frameworks, no dependencies.**

[Features](#-features) • [Installation](#-installation) • [Usage](#-usage) • [Architecture](#-project-architecture) • [Contributing](#-contributing)

</div>

---

## 📖 Overview

**AH CALC** is a lightweight, browser-based calculator that combines a clean neon-on-dark visual identity with practical everyday functionality. Built entirely with vanilla **HTML5**, **CSS3**, and **JavaScript** — no external libraries, no build tools, no bloat — it's designed to be simple to read, easy to extend, and instantly usable by opening a single file in the browser.

The project demonstrates core front-end fundamentals: DOM manipulation, event-driven programming, browser storage persistence, and expression evaluation, all wrapped in a polished, arcade-style dark UI with glowing green accents.

> 💡 **Tip:** Because AH CALC has zero dependencies, it can be dropped into any static site, portfolio, or embedded as a widget with no setup required.

---

## ✨ Features

| Feature | Description |
|---|---|
| ➕➖✖️➗ **Core Arithmetic** | Supports addition, subtraction, multiplication, and division |
| 🔢 **Decimal Support** | Enter and calculate floating-point numbers |
| 🟢 **ON / AC Controls** | Dedicated `ON` button to initialize the display and `AC` to clear it completely |
| ⌫ **Backspace** | Remove the last entered character without clearing the full expression |
| 🔁 **ANS Recall** | Reuse the result of the previous calculation directly in a new expression |
| 💾 **Persistent State** | Current input is saved to `localStorage` and automatically restored on page refresh |
| ⌨️ **Full Keyboard Support** | Operate the calculator entirely without a mouse |
| ⚠️ **Error Handling** | Invalid expressions gracefully display `Error` instead of crashing |
| 🎨 **Neon Dark UI** | Custom-designed dark theme with glowing green display and smooth hover animations |

---

## 🛠️ Technologies Used

<div align="center">

| Technology | Purpose |
|---|---|
| ![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white) | Semantic markup and calculator layout |
| ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white) | Flexbox layout, custom dark theme, glow effects, and hover transitions |
| ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black) | DOM manipulation, event handling, calculation logic, and state persistence |

</div>

**No frameworks. No build step. No npm install.** Just open the file and go.

---

## 📁 Folder Structure

```
Calculator/
├── index.html      # Markup structure & button layout
├── style.css        # Dark neon theme, layout, and animations
├── script.js         # Calculator logic, events & localStorage handling
└── README.md      # Project documentation
```

---

## ⚙️ Installation

Getting AH CALC running locally takes seconds — there's nothing to install.

```bash
# 1. Clone the repository
git clone https://github.com/hamzakhan78796/Calculator.git

# 2. Move into the project directory
cd Calculator

# 3. Open index.html in your browser
# (double-click the file, or use a live server extension)
```

> 📝 **Note:** Since this is a pure static project, you can also just download the three files (`index.html`, `style.css`, `script.js`) and open `index.html` directly — no server required.

---

## ▶️ Usage

1. Click the **ON** button to initialize the calculator display.
2. Enter numbers and operators using the on-screen buttons — or your keyboard.
3. Press **`=`** to evaluate the expression.
4. Use **`⌫`** to remove the last character, or **`AC`** to clear everything.
5. Press **`ANS`** to insert your last calculated result into a new expression.
6. Refresh the page — your last input is automatically restored, thanks to `localStorage`.

---

## ⌨️ Keyboard Shortcuts

AH CALC is fully operable from the keyboard:

| Key(s) | Action |
|---|---|
| `0`–`9` | Insert digit |
| `+` `-` `*` `/` | Insert operator |
| `.` | Insert decimal point |
| `Enter` | Calculate result (equivalent to `=`) |
| `Backspace` | Delete the last character |
| `Delete` | Clear the entire display |

---



## 🌐 Live Demo

> 🔗 **[Add your live demo link here]** — once deployed via GitHub Pages, Netlify, or Vercel.

To deploy via **GitHub Pages**:
1. Go to your repository **Settings → Pages**.
2. Select the `main` branch as the source.
3. Your calculator will be live at:
   `https://hamzakhan78796.github.io/Calculator/`

---

## 🏗️ Project Architecture

AH CALC follows a simple, single-responsibility, client-side architecture with no framework overhead:

```
┌─────────────────┐      ┌──────────────────┐      ┌───────────────────┐
│   index.html      │ ───▶ │    style.css       │ ───▶ │    script.js        │
│  Structure &      │      │  Visual theme &   │      │  Logic, events &    │
│  button layout    │      │  animations        │      │  localStorage        │
└─────────────────┘      └──────────────────┘      └───────────────────┘
```

- **`index.html`** defines the calculator's structure: the display field and the button grid, each wired to a JavaScript function via `onclick` attributes.
- **`style.css`** handles the entire dark, neon-accented visual identity — flexbox centering, glowing box-shadows, and interactive hover/scale transitions on buttons.
- **`script.js`** owns all application logic. The display `<input>` element itself acts as the single source of truth for the current expression, while `localStorage` mirrors that value so it survives page reloads.

---

## 🧠 JavaScript Concepts Used

- **DOM Manipulation** — selecting and updating the display via `getElementById` and `.value`
- **Event-Driven Programming** — inline `onclick` handlers plus a global `keydown` event listener
- **Browser Storage API** — `localStorage.setItem` / `getItem` / `removeItem` for state persistence across page reloads
- **Error Handling** — `try...catch` blocks to gracefully handle invalid expressions
- **String Manipulation** — `.slice()` for the backspace function
- **Conditional Logic** — validating numeric and operator keys during keyboard input
- **Dynamic Expression Evaluation** — using `eval()` to compute the final arithmetic result

---

## 🎯 Learning Outcomes

Building AH CALC reinforced several core front-end development skills:

- Structuring an interactive UI with semantic HTML and connecting it to JavaScript behavior
- Designing a cohesive visual theme using pure CSS (no frameworks like Bootstrap or Tailwind)
- Managing application state directly through the DOM and browser storage
- Handling real-world edge cases like invalid input and division errors
- Implementing keyboard accessibility alongside mouse/click interactions
- Writing clean, readable vanilla JavaScript without relying on external libraries

---

## 🚀 Future Improvements

- [ ] Add unit tests for calculation logic
- [ ] Replace `eval()` with a safer custom expression parser
- [ ] Add support for advanced operations (percentage, square root, exponents)
- [ ] Improve responsiveness for smaller mobile screens
- [ ] Add a calculation history panel
- [ ] Add light/dark theme toggle
- [ ] Add unit/integration tests with a JS testing framework

> ⚠️ **Warning:** The current implementation uses JavaScript's built-in `eval()` to evaluate expressions. While convenient for a small personal project, `eval()` can execute arbitrary code and should be replaced with a dedicated expression parser before using this project in any production or public-facing environment.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

1. Fork the repository
2. Create your feature branch: `git checkout -b feature/amazing-feature`
3. Commit your changes: `git commit -m 'Add some amazing feature'`
4. Push to the branch: `git push origin feature/amazing-feature`
5. Open a Pull Request

---

## 📄 License

This project does not currently include a `LICENSE` file. It's recommended to add one — the [MIT License](https://choosealicense.com/licenses/mit/) is a popular, permissive choice for open-source projects like this one.

---

## 👤 Author

**Hamza Khan**

- GitHub: [@hamzakhan78796](https://github.com/hamzakhan78796)
- Email: aslamhumza411@gmail.com

---

## 🙏 Acknowledgements

- Inspired by classic calculator UIs and modern neon/glassmorphism design trends
- Built as a hands-on project to strengthen core JavaScript and DOM fundamentals

---

## 💬 Support

If you run into an issue or have a suggestion, feel free to [open an issue](https://github.com/hamzakhan78796/Calculator/issues) on GitHub.

---

## ⭐ Star the Repository

If you found this project useful or interesting, please consider giving it a **star** ⭐ — it helps others discover it and motivates further development!

<div align="center">

**Made with 💚 and vanilla JavaScript**

</div>
