# 🎂 Birthday Surprise Web App

A premium, emotional, and magical birthday surprise web app built with **React** (Vite) + **Node.js/Express**.

---

## ✨ Features

- 🌟 **Landing Page** — Animated stars, floating particles, typewriter effect, glowing CTA button
- 🎉 **Birthday Reveal** — Letter-by-letter animated title, confetti explosion, floating balloons
- 📸 **Glassmorphism Popup** — Appears after 5 seconds, invites user to view memories
- 🖼️ **Masonry Photo Gallery** — With hover effects and fullscreen lightbox
- 📖 **Timeline** — Scroll-animated friendship story cards
- 💌 **Special Message** — Typewriter heartfelt message in a glass card
- 🎆 **Final Fireworks Section** — Phased reveal with fireworks and floating hearts
- 🎵 **Music Toggle** — Add your own birthday music mp3
- 🐣 **Easter Egg** — Click the birthday text 5 times for a hidden message!

---

## 🛠️ Setup & Installation

### Prerequisites
- Node.js v18+
- npm

### 1. Backend
```bash
cd birthday-surprise/backend
npm install
npm start
# Runs at http://localhost:3001
```

### 2. Frontend
```bash
cd birthday-surprise/frontend
npm install
npm run dev
# Runs at http://localhost:5173
```

---

## 🎨 Customization

### Change the Friend's Name
Edit **two files** — both have a `FRIEND_NAME` constant at the top:
- `frontend/src/pages/LandingPage.jsx`
- `frontend/src/pages/SurprisePage.jsx`

```js
const FRIEND_NAME = 'Akansha'; // ← Change this
```

### Add Your Photos
1. Drop your `.jpg`, `.png`, or `.webp` photos into:
   ```
   backend/public/memories/
   ```
2. Edit `frontend/src/data/memories.js`:
   ```js
   const memories = [
     { image: "/memories/photo1.jpg", caption: "Best Day Ever 🌟" },
     { image: "/memories/photo2.jpg", caption: "Our funniest moment 😂" },
     // ... add more
   ];
   ```

> **Note:** If a photo doesn't load, the gallery automatically shows a beautiful demo placeholder image.

### Add Birthday Music
Place your `.mp3` file at:
```
frontend/public/birthday-music.mp3
```
Then click the 🎵 button in the bottom-right corner of the app.

### Edit the Heartfelt Message
Open `frontend/src/components/SpecialMessage.jsx` and edit the `MESSAGE` constant.

### Edit the Timeline Cards
Open `frontend/src/components/Timeline.jsx` and edit the `TIMELINE_ITEMS` array.

---

## 📁 Folder Structure

```
birthday-surprise/
├── backend/
│   ├── server.js          ← Express server
│   ├── package.json
│   └── public/
│       └── memories/      ← DROP YOUR PHOTOS HERE
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── LandingPage.jsx      ← Landing page
│   │   │   └── SurprisePage.jsx     ← Main surprise page
│   │   ├── components/
│   │   │   ├── StarField.jsx
│   │   │   ├── FloatingParticles.jsx
│   │   │   ├── TypewriterText.jsx
│   │   │   ├── ConfettiBlast.jsx
│   │   │   ├── BalloonFloat.jsx
│   │   │   ├── FloatingHearts.jsx
│   │   │   ├── GlassmorphismPopup.jsx
│   │   │   ├── MemoryGallery.jsx
│   │   │   ├── Lightbox.jsx
│   │   │   ├── Timeline.jsx
│   │   │   ├── SpecialMessage.jsx
│   │   │   ├── FinalSurprise.jsx
│   │   │   └── MusicToggle.jsx
│   │   ├── data/
│   │   │   └── memories.js          ← EDIT THIS for your photos
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── vite.config.js
│   └── package.json
└── README.md
```

---

## 🐣 Easter Egg
Click the **"HAPPY BIRTHDAY [NAME]"** text exactly **5 times** to reveal a hidden message! 💕

---

## 🎨 Tech Stack
- **React 18** + **Vite**
- **Framer Motion** — all animations
- **canvas-confetti** — confetti & fireworks
- **React Router** — page routing
- **Node.js + Express** — backend & static file serving
- **Google Fonts** — Outfit, Dancing Script, Inter
- **Vanilla CSS** — glassmorphism, neon accents

---

Made with 💻❤️ by a programmer best friend
