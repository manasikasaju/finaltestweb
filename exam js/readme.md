# King’s College Final Exam – Module Challenge

## Overview
This project is a responsive web interface designed for the **King’s College Final Exam – Module Challenge**.
It demonstrates modern front-end practices using **HTML, CSS, and JavaScript** to create a **full-screen (Full HD) background image** with dynamic text positioning that alternates based on user interaction.

The design follows a **pixel-accurate layout**, supports **desktop and mobile screens**, and uses a single codebase without duplication.

---

## Features
- Full-screen **Full HD background image** (`100vw × 100vh`)
- Text overlay with two visual states:
  - **State 1:** Two-line text, slightly left-aligned
  - **State 2:** Single-line text, centered
- Button-controlled design toggle
- Fully responsive for **desktop and mobile**
- Clean, minimal UI with **Roboto** font
- No external frameworks (pure HTML, CSS, JS)

---

## Technologies Used
- HTML5
- CSS3
- JavaScript (ES6)
- Google Fonts (Roboto)

---

## Project Structure
```
.
├── index.html
├── style.css
├── script.js
└── README.md
```

---

## How It Works

### Layout
The background image is applied using CSS with:
- width: 100vw
- height: 100vh
- background-size: cover

This ensures the image fills the entire screen on all desktop resolutions, including Full HD.

### Text States
The text overlay switches between two states:

1. Default State  
   Two lines of text, slightly left of center, vertically centered.

2. Toggled State  
   Single line of text, centered horizontally and vertically.

State changes are handled by dynamically switching CSS classes using JavaScript.

---

## Responsiveness
- Desktop: Full-screen hero section with overlay text
- Mobile: Full viewport height using modern viewport units
- Font sizes scale using CSS clamp() for consistent readability

---

## Setup Instructions
1. Download the project files.
2. Place all files in the same directory.
3. Open index.html in any modern browser.
4. Click the Toggle Design button to switch layouts.

No dependencies or build steps are required.

---

## License
Educational use only.
