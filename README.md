# 🌙 Anniversary Website

A premium, cinematic anniversary website built with vanilla HTML, CSS, and JavaScript.

## Project Structure
```
anniversary/
├── index.html          ← Main page
├── css/
│   └── style.css       ← All styles
├── js/
│   ├── data.js         ← 🔴 EDIT THIS — all your personal content
│   └── main.js         ← All animations & interactions
└── photos/
    ├── 1.jpg
    ├── 2.jpg
    └── ...17.jpg
```

## Setup (5 minutes)

### 1. Edit `js/data.js`
- Set your `ANNIVERSARY_DATE`
- Update photo captions in `PHOTOS[]`
- Write personal things in `REASONS[]`
- Add your real meetup memories in `TIMELINE[]`
- Optionally add a music .mp3

### 2. Add your photos
- Create a `/photos/` folder
- Name your 17 photos: `1.jpg`, `2.jpg` ... `17.jpg`
- Or update the `src` paths in `data.js` to match your filenames

### 3. Replace her name
- In `index.html`, search for `Her` and replace with her actual name
- It appears in 2 places: `hero__names` and `final__names`

### 4. Deploy to Vercel
1. Push this folder to a GitHub repo
2. Go to [vercel.com](https://vercel.com)
3. Import your GitHub repo
4. Deploy — done ✨

## Features
- Lenis smooth scroll
- GSAP ScrollTrigger animations
- Custom magnetic cursor
- Floating particle canvas
- Photo gallery with lightbox (keyboard + touch swipe)
- Animated counter (live days/hours)
- Marquee text strip
- Music toggle button
- Scroll progress bar
- Aurora background effects
- Fully responsive

## Tech
- Vanilla HTML / CSS / JavaScript
- GSAP 3 + ScrollTrigger
- Lenis smooth scroll
- Google Fonts (Playfair Display, Jost, Great Vibes)
