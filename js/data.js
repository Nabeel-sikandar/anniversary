/* ════════════════════════════════════════
   data.js — EDIT EVERYTHING HERE
   This is the only file you need to change
   ════════════════════════════════════════ */

// ─── 1. ANNIVERSARY DATE ───────────────────────
// Change this to the exact date you became close / official
const ANNIVERSARY_DATE = new Date('2025-04-24'); // ← YOUR DATE HERE


// ─── 2. YOUR NAMES ────────────────────────────
// Replace "Her" with her actual name everywhere in index.html
// Search for: Her  →  Replace with her name


// ─── 3. PHOTOS (17 pictures) ──────────────────
// Put your photos in the /photos/ folder
// Then update the src paths below
// Caption = text shown on hover
const PHOTOS = [
  { src: 'photos/1.jpeg', caption: 'Pehli meetup 🌸' },
  { src: 'photos/2.jpeg', caption: 'Ye din yaad rahega' },
  { src: 'photos/3.jpeg', caption: 'Teri smile 💫' },
  { src: 'photos/4.jpeg', caption: 'Best day out 🌟' },
  { src: 'photos/5.jpeg', caption: 'Candid and perfect' },
  { src: 'photos/6.jpeg', caption: 'Ye wali favorite hai' },
  { src: 'photos/7.jpeg', caption: 'Golden memory ✨' },
  { src: 'photos/8.jpeg', caption: 'Together feels right' },
  { src: 'photos/9.jpeg', caption: 'Is wali se pyaar hai' },
  { src: 'photos/10.jpeg', caption: 'Wo walk jo bhuli nahi' },
  { src: 'photos/11.jpeg', caption: 'Tu itni khush lagti hai 💗' },
  { src: 'photos/12.jpeg', caption: 'A quiet moment of us' },
  { src: 'photos/13.jpeg', caption: 'Ye din bhoolna nahi 🤍' },
  { src: 'photos/14.jpeg', caption: 'Every second counted' },
  { src: 'photos/15.jpeg', caption: 'Meri favorite chaos' },
  { src: 'photos/16.jpeg', caption: 'Bas hum dono 🌙' },
  { src: 'photos/17.jpeg', caption: 'Perfect ending ✨' },
];


// ─── 4. REASONS / WHY HER ─────────────────────
// These are the "Things about you that stay with me" cards
// Write personal, specific things about her
const REASONS = [
  {
    title: 'Your laugh',
    text: 'Its contagious in the best way. Once I hear it, nothing else matters for a second.'
  },
  {
    title: 'How you care',
    text: 'You notice things no one else does. The small gestures that show how deeply you actually pay attention.'
  },
  {
    title: 'Your honesty',
    text: 'You say what you mean. Even when its uncomfortable. I respect that more than you know.'
  },
  {
    title: 'The way you listen',
    text: 'You actually listen. Not waiting to talk, not distracted. Actually present. Thats rare.'
  },
  {
    title: 'Your strength',
    text: 'You carry a lot quietly. You figure things out. That kind of quiet strength is something I truly admire.'
  },
  {
    title: 'Your voice',
    text: 'Even through a screen, even on a call — its the best part of my day every single time.'
  },
  {
    title: 'The random texts',
    text: 'The ones at weird hours about nothing. The ones that make me smile before Ive even fully woken up.'
  },
  {
    title: 'Being with you',
    text: 'Every moment feels easy. No pretending, no performance. Just us, and its enough.'
  },
];


// ─── 5. TIMELINE / MEMORIES ───────────────────
// These are your "Our First Month" timeline entries
// Add your real meetups, special moments, important days
const TIMELINE = [
  {
    date: 'The Beginning',
    emoji: '🌸',
    title: 'It Finally Became Real',
    text: 'That first conversation where we stopped pretending. Where we said the things wed been holding back. Thats when everything changed.',
  },
  {
    date: 'First Meetup',
    emoji: '☕',
    title: 'Seeing You Differently',
    text: 'I remember standing there and thinking — yeah. This is it. This person right here. I\'m in trouble.',
  },
  {
    date: 'Week 2',
    emoji: '🌙',
    title: 'The Call That Lasted Too Long',
    text: 'We were supposed to say good night hours before we actually did. Neither of us wanted to hang up. I didnt want that night to end.',
  },
  {
    date: 'A Special Day',
    emoji: '🎉',
    title: 'A Memory I Keep Close',
    text: 'This one Ill hold onto for a long time. The kind of moment you replay when youre missing someone.',
  },
  {
    date: 'Today — 1 Month',
    emoji: '🩷',
    title: 'One Month Down',
    text: 'A whole month of this beautiful thing. And I mean it when I say — I hope there are hundreds more.',
  },
];


// ─── 6. MUSIC (optional) ──────────────────────
// Put a .mp3 file in the root folder, then set the path below
// Or comment this out to disable music
const MUSIC_SRC = ''; // e.g. 'song.mp3'
