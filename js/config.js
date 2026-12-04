export const BOT_DIFFICULTIES = {
  easy: { label: 'קל', triviaChance: 0.60, memoryChance: 0.20 },
  medium: { label: 'בינוני', triviaChance: 0.85, memoryChance: 0.50 },
  hard: { label: 'קשה', triviaChance: 0.98, memoryChance: 0.85 },
};

export const TIMERS = {
  normal: 15,
  serious: 30,
};

// פרטי ה-Firebase Realtime Database מהפרויקט המקורי
export const FIREBASE_CONFIG = {
  apiKey: 'AIzaSyD-YOSA2nOwB_knR7bPLLkZ93teAsspU_0',
  authDomain: 'doubletriviaonline.firebaseapp.com',
  projectId: 'doubletriviaonline',
  storageBucket: 'doubletriviaonline.firebasestorage.app',
  messagingSenderId: '481045312726',
  appId: '1:481045312726:web:af9af75ff5d5d96534c577',
};

// כתובת Google Apps Script לשליחת משוב ואנליטיקה ל-Google Sheets
export const FEEDBACK_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwfV4K48iRLCJ7B25kmuMmMZbnBw4Z5w1KBizf9_3rd7kMmD3PBuFMkeXlHg6--xT0H/exec';

const SHARED_ICONS = [
  '🌟', '🎯', '🚀', '🔥', '💎', '🌈', '⚡', '🎨', '🧩', '🏆',
  '🎭', '🎪', '🦊', '🦉', '🐬', '🦋', '🌺', '🍀', '🍎', '🍕',
  '🎈', '🎁', '🔮', '🧭', '⚓', '🛸', '🌙', '☀️', '❄️', '🌊',
  '🦁', '🐼', '🐨', '🐸', '🐙', '🦄', '🐝', '🐢', '🌵', '🌻',
  '🍓', '🍉', '🍩', '🥨', '🎻', '🥁', '🎺', '📷', '📚', '🔑',
];

export const CATEGORIES = [
  {
    id: 'general',
    name: '🎲 ידע כללי',
    serious: false,
    icons: ['🎲', '🧠', '💡', '🔍', '🗞️', '🏛️', '🌐', '🕰️', '🗝️', '📜', ...SHARED_ICONS],
    subtopics: [
      { id: 'general-easy', name: 'פשוט (מתאים לילדים)', file: 'questions/general-easy.js' },
      { id: 'general-normal', name: 'רגיל', file: 'questions/general-normal.js' },
      { id: 'general-hard', name: 'קשה', file: 'questions/general-hard.js' },
      { id: 'general-challenge', name: 'אתגר (ממש קשה!)', file: 'questions/general-challenge.js' },
    ],
  },
  {
    id: 'kids',
    name: '🧸 ילדים (עד גיל 10)',
    serious: false,
    icons: ['🧸', '🐶', '🐱', '🐰', '🐼', '🦁', '🐸', '🐥', '🚂', '🖍️', ...SHARED_ICONS],
    subtopics: [
      { id: 'kids-mixed', name: 'מעורבב', file: 'questions/kids.js' },
    ],
  },
  {
    id: 'elementary',
    name: '🎒 יסודי (כיתות ג\'-ו\')',
    serious: false,
    icons: ['🎒', '✏️', '📐', '🔬', '📖', '🗺️', '🧮', '🌱', '🌍', '🎨', ...SHARED_ICONS],
    subtopics: [
      { id: 'elementary-mixed', name: 'מעורבב', file: 'questions/elementary-mixed.js' },
      { id: 'elementary-science', name: 'מדעים וטבע', file: 'questions/elementary-science.js' },
      { id: 'elementary-geo-history', name: 'גאוגרפיה והיסטוריה', file: 'questions/elementary-geo-history.js' },
      { id: 'elementary-language', name: 'שפה וספרות', file: 'questions/elementary-language.js' },
      { id: 'elementary-math', name: 'מתמטיקה והיגיון', file: 'questions/elementary-math.js' },
    ],
  },
  {
    id: 'evolution',
    name: '🧬 אבולוציה',
    serious: false,
    icons: ['🧬', '🦕', '🦖', '🦎', '🐒', '🦴', '🐚', '🌿', '🦠', '🦜', ...SHARED_ICONS],
    subtopics: [
      { id: 'evolution-mixed', name: 'מעורבב', file: 'questions/evolution.js' },
    ],
  },
  {
    id: 'physics',
    name: '🧲 פיזיקה',
    serious: true,
    icons: ['🧲', '⚡', '⚛️', '🔭', '⚙️', '💡', '🔋', '🛰️', '🌊', '⚖️', ...SHARED_ICONS],
    subtopics: [
      { id: 'physics-mechanics', name: 'מכניקה', file: 'questions/physics-mechanics.js' },
      { id: 'physics-electricity', name: 'חשמל', file: 'questions/physics-electricity.js' },
      { id: 'physics-mixed', name: 'מעורבב', file: 'questions/physics-mixed.js' },
    ],
  },
  {
    id: 'math',
    name: '➗ מתמטיקה',
    serious: true,
    icons: ['➗', '➕', '✖️', '📐', '📏', '📊', '📈', '♾️', '🔢', '🔺', ...SHARED_ICONS],
    subtopics: [
      { id: 'math-calculus', name: 'חדו"א', file: 'questions/math-calculus.js' },
      { id: 'math-geometry-trig', name: 'הנדסה וטריגו', file: 'questions/math-geometry-trig.js' },
      { id: 'math-mixed', name: 'מעורבב', file: 'questions/math-mixed.js' },
    ],
  },
  {
    id: 'cs',
    name: '💻 מדעי המחשב',
    serious: true,
    icons: ['💻', '⌨️', '🖥️', '🐛', '🤖', '🔌', '🗄️', '🔒', '📡', '💾', ...SHARED_ICONS],
    subtopics: [
      { id: 'cs-java', name: 'Java', file: 'questions/cs-java.js' },
      { id: 'cs-python', name: 'Python', file: 'questions/cs-python.js' },
      { id: 'cs-javascript', name: 'JavaScript', file: 'questions/cs-javascript.js' },
      { id: 'cs-csharp', name: 'C#', file: 'questions/cs-csharp.js' },
    ],
  },
  {
    id: 'sports',
    name: '⚽ ספורט',
    serious: false,
    icons: ['⚽', '🏀', '🏐', '🎾', '🏅', '🥇', '🏆', '🏊', '🚴', '🥊', ...SHARED_ICONS],
    subtopics: [
      { id: 'sports-mixed', name: 'מעורבב', file: 'questions/sports-mixed.js' },
      { id: 'sports-football', name: 'כדורגל', file: 'questions/sports-football.js' },
      { id: 'sports-basketball', name: 'כדורסל', file: 'questions/sports-basketball.js' },
      { id: 'sports-volleyball', name: 'כדורעף', file: 'questions/sports-volleyball.js' },
    ],
  },
  {
    id: 'history',
    name: '📜 היסטוריה',
    serious: true,
    icons: ['📜', '🏛️', '🏺', '⚔️', '🛡️', '👑', '🗿', '🕯️', '🚂', '🕊️', ...SHARED_ICONS],
    subtopics: [
      { id: 'history-mixed', name: 'מעורבב', file: 'questions/history-mixed.js' },
      { id: 'history-israel-founding', name: 'הקמת המדינה', file: 'questions/history-israel-founding.js' },
      { id: 'history-holocaust', name: 'השואה', file: 'questions/history-holocaust.js' },
      { id: 'history-nationalism', name: 'לאומיות', file: 'questions/history-nationalism.js' },
      { id: 'history-ww1', name: 'מלחמת העולם ה-1', file: 'questions/history-ww1.js' },
      { id: 'history-ww2', name: 'מלחמת העולם ה-2', file: 'questions/history-ww2.js' },
      { id: 'history-israel-wars', name: 'מלחמות ישראל', file: 'questions/history-israel-wars.js' },
    ],
  },
  {
    id: 'civics',
    name: '⚖️ אזרחות',
    serious: true,
    icons: ['⚖️', '🏛️', '🗳️', '📜', '🕊️', '🇮🇱', '🤝', '📰', '🗽', '🛡️', ...SHARED_ICONS],
    subtopics: [
      { id: 'civics-mixed', name: 'מעורבב', file: 'questions/civics-mixed.js' },
      { id: 'civics-rights', name: 'זכויות', file: 'questions/civics-rights.js' },
      { id: 'civics-bagrut', name: 'חומרי בגרות', file: 'questions/civics-bagrut.js' },
    ],
  },
  {
    id: 'bible',
    name: '📖 תנ"ך',
    serious: false,
    icons: ['📖', '🕊️', '👑', '🌿', '🏺', '🕯️', '⛰️', '🌊', '🌾', '🦁', ...SHARED_ICONS],
    subtopics: [
      { id: 'bible-mixed', name: 'מעורבב', file: 'questions/bible-mixed.js' },
      { id: 'bible-ecclesiastes', name: 'קהלת', file: 'questions/bible-ecclesiastes.js' },
      { id: 'bible-job', name: 'איוב', file: 'questions/bible-job.js' },
      { id: 'bible-genesis', name: 'בראשית', file: 'questions/bible-genesis.js' },
    ],
  },
  {
    id: 'youth_tv',
    name: '📺 סדרות נוער',
    serious: false,
    icons: ['📺', '🎬', '🌟', '🍿', '🎭', '🎤', '🎧', '🕵️', '🏝️', '🔮', ...SHARED_ICONS],
    subtopics: [
      { id: 'tv-hahamama', name: 'החממה', file: 'questions/tv-hahamama.js' },
      { id: 'tv-gallis', name: 'גאליס', file: 'questions/tv-gallis.js' },
      { id: 'tv-hashminiya', name: 'השמיניה', file: 'questions/tv-hashminiya.js' },
      { id: 'tv-shchuna', name: 'שכונה', file: 'questions/tv-shchuna.js' },
    ],
  },
  {
    id: 'geography',
    name: '🌍 גיאוגרפיה',
    serious: false,
    icons: ['🌍', '🗺️', '🏔️', '🌋', '🏝️', '🧭', '✈️', '🏜️', '🌊', '🗼', ...SHARED_ICONS],
    subtopics: [
      { id: 'geography-mixed', name: 'מעורבב', file: 'questions/geography.js' },
    ],
  },
  {
    id: 'music',
    name: '🎸 מוזיקה',
    serious: false,
    icons: ['🎸', '🎵', '🎶', '🎹', '🥁', '🎷', '🎺', '🎻', '🎤', '🎧', ...SHARED_ICONS],
    subtopics: [
      { id: 'music-mixed', name: 'מעורבב', file: 'questions/music.js' },
    ],
  },
];

export function getCategoryById(categoryId) {
  return CATEGORIES.find((c) => c.id === categoryId) || CATEGORIES[0];
}

export function getSubtopicById(category, subtopicId) {
  return category.subtopics.find((s) => s.id === subtopicId) || category.subtopics[0];
}

export function getDesktopColumns(pairsCount) {
  if (pairsCount <= 10) return 5;
  if (pairsCount === 20) return 8;
  return 10;
}
