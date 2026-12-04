import { FEEDBACK_SCRIPT_URL } from './config.js';

const SAVE_KEY = 'savedTriviaGame';
const MUTE_KEY = 'doubleTriviaMuted';

export function saveGameState(state) {
  try {
    if (!state || state.mode === 'online' || state.finished) return;
    localStorage.setItem(SAVE_KEY, JSON.stringify({
      ...state,
      savedAt: Date.now(),
    }));
  } catch {
    // התעלם משגיאות אחסון מקומי
  }
}

export function loadSavedGameState() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.cards) || !Array.isArray(parsed.teams)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function clearSavedGameState() {
  try {
    localStorage.removeItem(SAVE_KEY);
  } catch {
    // התעלם
  }
}

export function loadMutePreference() {
  try {
    return localStorage.getItem(MUTE_KEY) === 'true';
  } catch {
    return false;
  }
}

export function saveMutePreference(muted) {
  try {
    localStorage.setItem(MUTE_KEY, muted ? 'true' : 'false');
  } catch {
    // התעלם
  }
}

export async function sendAnalyticsEvent(eventName, payload = {}) {
  if (!FEEDBACK_SCRIPT_URL) return;
  try {
    await fetch(FEEDBACK_SCRIPT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        type: 'analytics',
        event: eventName,
        timestamp: new Date().toISOString(),
        ...payload,
      }),
    });
  } catch {
    // אנליטיקה לא חוסמת משחק
  }
}

export async function submitFeedback({ rating, message, category, pairsCount }) {
  const payload = {
    type: 'feedback',
    rating,
    message,
    category,
    pairsCount,
    timestamp: new Date().toISOString(),
  };

  if (!FEEDBACK_SCRIPT_URL) {
    // שמירה מקומית כגיבוי אם לא הוגדר Google Apps Script
    try {
      const prev = JSON.parse(localStorage.getItem('doubleTriviaFeedbacks') || '[]');
      prev.push(payload);
      localStorage.setItem('doubleTriviaFeedbacks', JSON.stringify(prev.slice(-20)));
    } catch {
      // התעלם
    }
    return { ok: true, localOnly: true };
  }

  await fetch(FEEDBACK_SCRIPT_URL, {
    method: 'POST',
    mode: 'no-cors',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  return { ok: true, localOnly: false };
}
