# 🧘 ZenFocus — Aesthetic Pomodoro Timer

<div align="center">

![ZenFocus](screenshot_main.png)

**A calm, beautiful Pomodoro timer designed to boost your focus and productivity.**

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

[Live Demo](#) · [Features](#-features) · [Screenshots](#-screenshots) · [Getting Started](#-getting-started)

</div>

---

## ✨ Overview

**ZenFocus** is a minimalist, visually stunning Pomodoro timer built entirely with vanilla HTML, CSS, and JavaScript. It combines the proven [Pomodoro Technique](https://en.wikipedia.org/wiki/Pomodoro_Technique) with a serene glassmorphism design aesthetic to help you stay focused without distractions.

> The Pomodoro Technique is a time management method that uses timed intervals (typically 25 minutes) of focused work followed by short breaks to improve concentration and reduce mental fatigue.

---

## 🚀 Features

### ⏱️ Timer Modes
| Mode | Duration | Purpose |
|------|----------|---------|
| 🔴 **Focus** | 25 minutes | Deep work session |
| 🟢 **Short Break** | 5 minutes | Quick rest between sessions |
| 🔵 **Long Break** | 15 minutes | Extended rest after 4 sessions |

### 📋 Task Management
- Add tasks to keep track of what you're working on during each session
- Check off completed tasks with a single click
- Delete tasks with the `×` button
- Press `Enter` to quickly add tasks without reaching for the mouse

### 🎨 Design Highlights
- **Glassmorphism UI** — frosted glass cards with `backdrop-filter: blur`
- **Ambient Background** — dreamy gradient overlay on a zen wallpaper
- **Smooth Animations** — fade-in and slide-up keyframe animations
- **Dynamic Theme Switching** — background color shifts between Focus and Break modes
- **Browser Tab Sync** — the live timer countdown is reflected in the browser tab title
- **Outfit Font** — clean Google Font for a premium typographic feel
- **Custom Scrollbar** — styled minimal scrollbar in the task list
- **Responsive Layout** — centered, mobile-friendly design

---

## 📸 Screenshots

### Main View — Focus Mode
![ZenFocus Main View](screenshot_main.png)

> The app on launch: glassmorphism timer card with the 25:00 Focus timer, mode selector, and task panel.

### Task Panel — Adding a Task
![ZenFocus Task View](screenshot_task.png)

> Typing a new task into the input field. Press **Add** or hit **Enter** to add it to the list.

---

## 🗂️ Project Structure

```
antigravity-zen-timer/
│
├── index.html          # App structure and HTML markup
├── style.css           # All styling — glassmorphism, animations, layout
├── script.js           # Timer logic, mode switching, task management
├── bg.png              # Ambient background wallpaper
├── icon.png            # ZenFocus logo / zen circle icon
├── screenshot_main.png # App screenshot (main view)
└── screenshot_task.png # App screenshot (task view)
```

---

## 🛠️ Getting Started

### Option 1 — Open Directly (No Server Required)

Just clone the repo and open `index.html` in your browser:

```bash
git clone https://github.com/MirayTepe/antigravity-zen-timer.git
cd antigravity-zen-timer
# Then open index.html in your browser
```

On Windows:
```powershell
start index.html
```

On macOS/Linux:
```bash
open index.html
# or
xdg-open index.html
```

### Option 2 — Use a Local Server (Recommended)

For the best experience (especially for fonts and assets to load correctly), use a local server:

**Using Python:**
```bash
python -m http.server 8080
# Then open http://localhost:8080
```

**Using Node.js (npx serve):**
```bash
npx serve .
```

**Using VS Code Live Server extension:**
- Install the [Live Server](https://marketplace.visualstudio.com/items?itemName=ritwickdey.LiveServer) extension
- Right-click `index.html` → **Open with Live Server**

---

## 🧩 How to Use

1. **Select a Mode** — Choose between **Focus**, **Short Break**, or **Long Break** at the top
2. **Start the Timer** — Click the **START** button to begin the countdown
3. **Pause if Needed** — Click **PAUSE** to pause; the button toggles between START and PAUSE
4. **Reset** — Click the 🔄 reset icon to return to the beginning of the current mode
5. **Add Tasks** — Type your task in the input field and press **Add** or **Enter**
6. **Complete Tasks** — Click the checkbox next to a task to mark it done (strikethrough style)
7. **Delete Tasks** — Click the **×** button on the right of any task to remove it

---

## 🎨 Design System

### Color Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--bg-focus` | `#1e1e2f → #2d2d44` | Focus mode gradient |
| `--bg-break` | `#1a2a2a → #243b3b` | Break mode gradient |
| `--glass-bg` | `rgba(255,255,255, 0.05)` | Card background |
| `--glass-border` | `rgba(255,255,255, 0.1)` | Card/input borders |
| `--accent-focus` | `#ff6b6b` | Focus accent color |
| `--accent-break` | `#4ecdc4` | Break accent color |
| `--text-main` | `#f8f9fa` | Primary text |
| `--text-dim` | `rgba(248,249,250, 0.6)` | Muted/secondary text |

### Typography
- **Font**: [Outfit](https://fonts.google.com/specimen/Outfit) (Google Fonts)
- **Weights**: 300 (light), 400 (regular), 600 (bold)
- **Timer display**: 6rem, weight 600, tabular-nums for stable digit width

### Animations
- `fadeIn` — Elements fade in from slightly below (Y+10px)
- `slideUp` — Task section slides up on page load with a slight delay

---

## 🔧 Customization

You can easily customize the timer durations by editing the `modes` object in `script.js`:

```js
const modes = {
    focus: 25 * 60,   // Change 25 to your preferred focus duration (in minutes)
    short:  5 * 60,   // Change 5 to your preferred short break duration
    long:  15 * 60    // Change 15 to your preferred long break duration
};
```

To change the background image, replace `bg.png` with your own image file and update the CSS in `style.css`:

```css
body {
    background: linear-gradient(rgba(30, 30, 47, 0.6), rgba(30, 30, 47, 0.6)), url('your-image.png');
}
```

---

## 🌱 Roadmap / Future Ideas

- [ ] 🔔 Audio notification when a session ends (Web Audio API)
- [ ] 📊 Session statistics and daily tracking
- [ ] 💾 Task persistence with `localStorage`
- [ ] 🌗 Light / dark mode toggle
- [ ] 🌍 Multi-language support
- [ ] ⚙️ Customizable timer durations from the UI
- [ ] 🎵 Ambient background sounds (rain, white noise, etc.)

---

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

## 🙏 Acknowledgements

- Pomodoro Technique by [Francesco Cirillo](https://francescocirillo.com/pages/pomodoro-technique)
- [Outfit Font](https://fonts.google.com/specimen/Outfit) via Google Fonts
- Glassmorphism design inspiration from the modern UI community

---

<div align="center">

Made with 🧘 and ☕ by [MirayTepe](https://github.com/MirayTepe)

</div>
