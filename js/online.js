import { FIREBASE_CONFIG } from './config.js';

let firebaseModules = null;
let dbInstance = null;

async function ensureFirebase() {
  if (!FIREBASE_CONFIG.apiKey || (!FIREBASE_CONFIG.databaseURL && !FIREBASE_CONFIG.projectId)) {
    throw new Error('כדי לשחק אונליין יש להגדיר את פרטי ה-Firebase Realtime Database בקובץ js/config.js.');
  }

  if (!firebaseModules) {
    const [appMod, dbMod] = await Promise.all([
      import('https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js'),
      import('https://www.gstatic.com/firebasejs/10.14.1/firebase-database.js'),
    ]);
    firebaseModules = { ...appMod, ...dbMod };
  }

  if (!dbInstance) {
    const apps = firebaseModules.getApps();
    const app = apps.length ? apps[0] : firebaseModules.initializeApp(FIREBASE_CONFIG);
    dbInstance = firebaseModules.getDatabase(app);
  }

  return { db: dbInstance, ...firebaseModules };
}

export function generatePlayerId() {
  if (crypto && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `p_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

export async function createOnlineRoom({ hostId, hostName, categoryId, subtopicId, pairsCount }) {
  const { db, ref, get, set } = await ensureFirebase();

  let roomCode = '';
  for (let attempt = 0; attempt < 8; attempt += 1) {
    const candidate = String(Math.floor(1000 + Math.random() * 9000));
    const snap = await get(ref(db, `rooms/${candidate}`));
    if (!snap.exists()) {
      roomCode = candidate;
      break;
    }
  }
  if (!roomCode) {
    throw new Error('לא הצלחנו להקצות קוד חדר פנוי. נסו שוב.');
  }

  const roomData = {
    code: roomCode,
    hostId,
    status: 'lobby',
    settings: { categoryId, subtopicId, pairsCount },
    players: {
      [hostId]: {
        id: hostId,
        name: hostName || 'מארח',
        isHost: true,
        joinedAt: Date.now(),
      },
    },
    createdAt: Date.now(),
  };

  await set(ref(db, `rooms/${roomCode}`), roomData);
  return roomData;
}

export async function joinOnlineRoom({ code, playerId, playerName }) {
  const { db, ref, get, update } = await ensureFirebase();
  const roomRef = ref(db, `rooms/${code}`);
  const snap = await get(roomRef);

  if (!snap.exists()) {
    throw new Error(`חדר ${code} לא נמצא.`);
  }
  const room = snap.val();
  if (room.status !== 'lobby') {
    throw new Error('המשחק בחדר זה כבר התחיל.');
  }

  await update(ref(db, `rooms/${code}/players/${playerId}`), {
    id: playerId,
    name: playerName || 'אורח',
    isHost: false,
    joinedAt: Date.now(),
  });

  return room;
}

export async function startOnlineRoomGame(code, gameInit) {
  const { db, ref, update } = await ensureFirebase();
  await update(ref(db, `rooms/${code}`), {
    status: 'playing',
    gameInit,
    lastAction: null,
  });
}

export async function pushOnlineAction(code, action) {
  const { db, ref, set } = await ensureFirebase();
  await set(ref(db, `rooms/${code}/lastAction`), {
    ...action,
    actionId: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    ts: Date.now(),
  });
}

export async function subscribeOnlineRoom(code, onUpdate) {
  const { db, ref, onValue } = await ensureFirebase();
  const roomRef = ref(db, `rooms/${code}`);
  const unsubscribe = onValue(roomRef, (snap) => {
    onUpdate(snap.exists() ? snap.val() : null);
  });
  return unsubscribe;
}

export async function leaveOnlineRoom(code, playerId, isHost) {
  if (!code || !dbInstance || !firebaseModules) return;
  const { ref, remove } = firebaseModules;
  try {
    if (isHost) {
      await remove(ref(dbInstance, `rooms/${code}`));
    } else if (playerId) {
      await remove(ref(dbInstance, `rooms/${code}/players/${playerId}`));
    }
  } catch {
    // התעלם משגיאות ניקוי ביציאה
  }
}
