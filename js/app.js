import {
  BOT_DIFFICULTIES,
  CATEGORIES,
  TIMERS,
  getCategoryById,
  getSubtopicById,
} from './config.js';
import { sound } from './sound.js';
import {
  clearSavedGameState,
  loadMutePreference,
  loadSavedGameState,
  saveGameState,
  saveMutePreference,
  sendAnalyticsEvent,
  submitFeedback,
} from './storage.js';
import { BotPlayer } from './bot.js';
import {
  createOnlineRoom,
  generatePlayerId,
  joinOnlineRoom,
  leaveOnlineRoom,
  pushOnlineAction,
  startOnlineRoomGame,
  subscribeOnlineRoom,
} from './online.js';
import {
  els,
  launchConfetti,
  renderBoard,
  renderPodium,
  renderScoreboard,
  renderTeamNameInputs,
  showScreen,
  showStreakToast,
} from './ui.js';

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const state = {
  mode: 'local', // 'local' | 'bot' | 'online'
  categoryId: CATEGORIES[0].id,
  subtopicId: CATEGORIES[0].subtopics[0].id,
  pairsCount: 20,
  teams: [],
  currentTurnIndex: 0,
  cards: [],
  questionsPool: [],
  flippedIndices: [],
  boardLocked: false,
  activePairId: null,
  activeQuestion: null,
  timerInterval: null,
  secondsLeft: 0,
  startedAt: 0,
  finished: false,
  bot: null,
  online: {
    playerId: generatePlayerId(),
    roomCode: null,
    isHost: false,
    unsubscribe: null,
    lastProcessedActionId: null,
    roleMode: 'host', // 'host' | 'guest'
  },
};

// ---------------- Initialization ----------------

function init() {
  const muted = loadMutePreference();
  sound.setMuted(muted);
  updateSoundButton();

  populateCategories();
  renderTeamNameInputs(Number(els.playerCountSelect.value));
  checkSavedGame();
  bindEvents();

  sendAnalyticsEvent('page_visit');
}

function updateSoundButton() {
  const muted = sound.isMuted();
  els.soundToggleBtn.textContent = muted ? '🔇 מושתק' : '🔊 סאונד פועל';
  els.soundToggleBtn.setAttribute('aria-pressed', muted ? 'true' : 'false');
}

function populateCategories() {
  els.categorySelect.replaceChildren();
  CATEGORIES.forEach((cat) => {
    const opt = document.createElement('option');
    opt.value = cat.id;
    opt.textContent = cat.name;
    els.categorySelect.appendChild(opt);
  });
  populateSubtopics(CATEGORIES[0].id);
}

function populateSubtopics(categoryId) {
  const cat = getCategoryById(categoryId);
  els.subcategorySelect.replaceChildren();
  cat.subtopics.forEach((sub) => {
    const opt = document.createElement('option');
    opt.value = sub.id;
    opt.textContent = sub.name;
    els.subcategorySelect.appendChild(opt);
  });

  els.subcategoryRow.hidden = cat.subtopics.length <= 1;
  els.topicMetaBadge.textContent = cat.serious
    ? '📚 נושא רציני: 30 שניות לשאלה + מצב למידה בטעות'
    : '⏱️ נושא רגיל: 15 שניות לשאלה';
}

function checkSavedGame() {
  const saved = loadSavedGameState();
  if (!saved) {
    els.resumeContainer.hidden = true;
    return;
  }
  const cat = getCategoryById(saved.categoryId);
  const solvedCount = saved.cards.filter((c) => c.solved).length / 2;
  const totalPairs = saved.cards.length / 2;
  els.resumeDetails.textContent = `${cat.name} • ${solvedCount}/${totalPairs} זוגות • תור: ${saved.teams[saved.currentTurnIndex]?.name || ''}`;
  els.resumeContainer.hidden = false;
}

// ---------------- Event Bindings ----------------

function bindEvents() {
  els.soundToggleBtn.addEventListener('click', () => {
    const nextMuted = !sound.isMuted();
    sound.setMuted(nextMuted);
    saveMutePreference(nextMuted);
    updateSoundButton();
  });

  els.exitGameBtn.addEventListener('click', async () => {
    stopTimer();
    closeTriviaDialogSafe();
    if (state.mode === 'online' && state.online.roomCode) {
      await cleanupOnlineRoom();
    }
    state.finished = false;
    checkSavedGame();
    showScreen('setup');
  });

  els.modeRadios.forEach((radio) => {
    radio.addEventListener('change', () => {
      const mode = document.querySelector('input[name="game-mode"]:checked').value;
      els.localOptions.hidden = mode !== 'local';
      els.botOptions.hidden = mode !== 'bot';
      els.onlineOptions.hidden = mode !== 'online';
      updateStartButtonLabel();
    });
  });

  els.playerCountSelect.addEventListener('change', () => {
    renderTeamNameInputs(Number(els.playerCountSelect.value));
  });

  els.categorySelect.addEventListener('change', (e) => {
    populateSubtopics(e.target.value);
  });

  els.onlineHostTab.addEventListener('click', () => {
    state.online.roleMode = 'host';
    els.onlineGuestJoin.hidden = true;
    els.onlineStatusNote.textContent = 'במצב מארח: בחרו נושא וכמות זוגות למטה ולחצו "צור חדר אונליין".';
    updateStartButtonLabel();
  });

  els.onlineGuestTab.addEventListener('click', () => {
    state.online.roleMode = 'guest';
    els.onlineGuestJoin.hidden = false;
    els.onlineStatusNote.textContent = 'הזינו קוד חדר בן 4 ספרות ולחצו "הצטרף".';
    updateStartButtonLabel();
  });

  els.joinRoomBtn.addEventListener('click', handleGuestJoinRoom);

  els.setupForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    await handleStartFromSetup();
  });

  els.resumeGameBtn.addEventListener('click', handleResumeSavedGame);
  els.discardSaveBtn.addEventListener('click', () => {
    clearSavedGameState();
    checkSavedGame();
  });

  els.copyRoomCodeBtn.addEventListener('click', async () => {
    if (!state.online.roomCode) return;
    try {
      await navigator.clipboard.writeText(state.online.roomCode);
      els.copyRoomCodeBtn.textContent = '✅ הועתק!';
      setTimeout(() => {
        els.copyRoomCodeBtn.textContent = '📋 העתק קוד';
      }, 1500);
    } catch {
      // התעלם אם אין הרשאת לוח
    }
  });

  els.hostStartOnlineBtn.addEventListener('click', handleHostStartOnlineGame);
  els.leaveLobbyBtn.addEventListener('click', async () => {
    await cleanupOnlineRoom();
    showScreen('setup');
  });

  els.revealQuestionBtn.addEventListener('click', () => {
    if (state.mode === 'online') {
      if (!isMyOnlineTurn()) return;
      pushOnlineAction(state.online.roomCode, {
        type: 'REVEAL_QUESTION',
        actorId: state.online.playerId,
      });
    } else {
      revealQuestionStage();
    }
  });

  els.triviaCloseXBtn.addEventListener('click', finishLearningDialog);
  els.learningContinueBtn.addEventListener('click', finishLearningDialog);

  els.playAgainBtn.addEventListener('click', () => {
    showScreen('setup');
    checkSavedGame();
  });

  els.feedbackForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const ratingInput = document.querySelector('input[name="rating"]:checked');
    const rating = ratingInput ? Number(ratingInput.value) : 0;
    const message = els.feedbackText.value.trim();
    if (!rating && !message) {
      els.feedbackStatus.textContent = 'נא לבחור דירוג כוכבים או לכתוב הודעה.';
      return;
    }
    els.feedbackStatus.textContent = 'שולח...';
    await submitFeedback({
      rating,
      message,
      category: state.categoryId,
      pairsCount: state.pairsCount,
    });
    els.feedbackStatus.textContent = 'תודה רבה על המשוב! 💛';
    els.feedbackText.value = '';
  });
}

function updateStartButtonLabel() {
  const mode = document.querySelector('input[name="game-mode"]:checked').value;
  if (mode === 'online') {
    els.startGameBtn.textContent = state.online.roleMode === 'host'
      ? '🏠 צור חדר אונליין'
      : '🚪 הצטרף לחדר';
    els.startGameBtn.hidden = state.online.roleMode === 'guest';
  } else {
    els.startGameBtn.textContent = '🚀 התחל משחק!';
    els.startGameBtn.hidden = false;
  }
}

// ---------------- Question Loading ----------------

async function loadQuestionsForSelection(categoryId, subtopicId, desiredPairs) {
  const cat = getCategoryById(categoryId);
  const sub = getSubtopicById(cat, subtopicId);

  const primaryMod = await import(`../${sub.file}`);
  let pool = Array.isArray(primaryMod.default) ? [...primaryMod.default] : [];

  // אם נבחרו יותר זוגות ממספר השאלות בתת-הנושא, השלם מתתי-נושאים אחרים באותה קטגוריה
  if (pool.length < desiredPairs && cat.subtopics.length > 1) {
    const seen = new Set(pool.map((q) => q.question));
    for (const other of cat.subtopics) {
      if (other.id === sub.id) continue;
      const mod = await import(`../${other.file}`);
      const list = Array.isArray(mod.default) ? mod.default : [];
      for (const item of list) {
        if (!seen.has(item.question)) {
          seen.add(item.question);
          pool.push(item);
        }
      }
      if (pool.length >= desiredPairs) break;
    }
  }

  return shuffleArray(pool);
}

function buildBoardCards(category, pairsCount) {
  const icons = shuffleArray(category.icons).slice(0, pairsCount);
  const cards = [];
  icons.forEach((icon, pairId) => {
    cards.push({ pairId, icon, flipped: false, solved: false });
    cards.push({ pairId, icon, flipped: false, solved: false });
  });
  return shuffleArray(cards);
}

// ---------------- Start / Resume ----------------

async function handleStartFromSetup() {
  const mode = document.querySelector('input[name="game-mode"]:checked').value;
  const categoryId = els.categorySelect.value;
  const subtopicId = els.subcategorySelect.value;
  const pairsCount = Number(document.querySelector('input[name="pairs-count"]:checked').value);

  if (mode === 'online') {
    await handleHostCreateRoom(categoryId, subtopicId, pairsCount);
    return;
  }

  const category = getCategoryById(categoryId);
  const questionsPool = await loadQuestionsForSelection(categoryId, subtopicId, pairsCount);
  const actualPairs = Math.min(pairsCount, questionsPool.length);

  let teams = [];
  let bot = null;

  if (mode === 'local') {
    const inputs = [...document.querySelectorAll('.team-name-input')];
    teams = inputs.map((inp, idx) => createTeamObj(inp.value.trim() || `קבוצה ${idx + 1}`, false, `local_${idx}`));
  } else if (mode === 'bot') {
    const playerName = els.botPlayerName.value.trim() || 'שחקן 1';
    const diff = els.botDifficultySelect.value;
    const diffLabel = BOT_DIFFICULTIES[diff]?.label || 'בינוני';
    teams = [
      createTeamObj(playerName, false, 'human'),
      createTeamObj(`בוט (${diffLabel})`, true, 'bot'),
    ];
    bot = new BotPlayer(diff);
  }

  startGameSession({
    mode,
    categoryId,
    subtopicId,
    pairsCount: actualPairs,
    teams,
    cards: buildBoardCards(category, actualPairs),
    questionsPool: questionsPool.slice(0, actualPairs),
    bot,
  });
}

function createTeamObj(name, isBot, id) {
  return {
    id,
    name,
    isBot,
    score: 0,
    pairsFound: 0,
    correctAnswers: 0,
    mistakes: 0,
    streak: 0,
    consecutiveMistakes: 0,
    mercyActive: false,
  };
}

function startGameSession({
  mode,
  categoryId,
  subtopicId,
  pairsCount,
  teams,
  cards,
  questionsPool,
  bot = null,
  currentTurnIndex = 0,
  startedAt = Date.now(),
}) {
  state.mode = mode;
  state.categoryId = categoryId;
  state.subtopicId = subtopicId;
  state.pairsCount = pairsCount;
  state.teams = teams;
  state.currentTurnIndex = currentTurnIndex;
  state.cards = cards;
  state.questionsPool = questionsPool;
  state.flippedIndices = [];
  state.boardLocked = false;
  state.activePairId = null;
  state.activeQuestion = null;
  state.startedAt = startedAt;
  state.finished = false;
  state.bot = bot;

  els.pairsTotalCount.textContent = String(pairsCount);
  els.onlineRoomPill.hidden = mode !== 'online';
  if (mode === 'online') {
    els.hudRoomCode.textContent = state.online.roomCode || '';
  }

  updateGameUI();
  showScreen('game');

  if (mode !== 'online') {
    saveGameState(exportSerializableState());
  }

  sendAnalyticsEvent('game_start', { mode, categoryId, subtopicId, pairsCount });
  maybeTriggerBotTurn();
}

function exportSerializableState() {
  return {
    mode: state.mode,
    categoryId: state.categoryId,
    subtopicId: state.subtopicId,
    pairsCount: state.pairsCount,
    teams: state.teams,
    currentTurnIndex: state.currentTurnIndex,
    cards: state.cards.map((c) => ({ ...c, flipped: false })),
    questionsPool: state.questionsPool,
    startedAt: state.startedAt,
    botDifficulty: state.bot ? state.bot.difficulty : null,
  };
}

function handleResumeSavedGame() {
  const saved = loadSavedGameState();
  if (!saved) return;
  const bot = saved.mode === 'bot' ? new BotPlayer(saved.botDifficulty || 'medium') : null;
  startGameSession({
    mode: saved.mode,
    categoryId: saved.categoryId,
    subtopicId: saved.subtopicId,
    pairsCount: saved.pairsCount,
    teams: saved.teams,
    cards: saved.cards,
    questionsPool: saved.questionsPool,
    bot,
    currentTurnIndex: saved.currentTurnIndex || 0,
    startedAt: saved.startedAt || Date.now(),
  });
}

// ---------------- Online Multiplayer ----------------

async function handleHostCreateRoom(categoryId, subtopicId, pairsCount) {
  const hostName = els.onlinePlayerName.value.trim() || 'מארח';
  els.onlineStatusNote.textContent = 'יוצר חדר...';
  try {
    const room = await createOnlineRoom({
      hostId: state.online.playerId,
      hostName,
      categoryId,
      subtopicId,
      pairsCount,
    });
    state.online.roomCode = room.code;
    state.online.isHost = true;
    state.online.lastProcessedActionId = null;

    enterLobbyScreen(room);
    state.online.unsubscribe = await subscribeOnlineRoom(room.code, handleOnlineRoomUpdate);
  } catch (err) {
    els.onlineStatusNote.textContent = `⚠️ ${err.message}`;
  }
}

async function handleGuestJoinRoom() {
  const code = els.roomCodeInput.value.trim();
  if (!/^\d{4}$/.test(code)) {
    els.onlineStatusNote.textContent = '⚠️ יש להזין קוד חדר בן 4 ספרות.';
    return;
  }
  const playerName = els.onlinePlayerName.value.trim() || 'אורח';
  els.onlineStatusNote.textContent = 'מתחבר לחדר...';
  try {
    const room = await joinOnlineRoom({
      code,
      playerId: state.online.playerId,
      playerName,
    });
    state.online.roomCode = code;
    state.online.isHost = false;
    state.online.lastProcessedActionId = null;

    enterLobbyScreen(room);
    state.online.unsubscribe = await subscribeOnlineRoom(code, handleOnlineRoomUpdate);
  } catch (err) {
    els.onlineStatusNote.textContent = `⚠️ ${err.message}`;
  }
}

function enterLobbyScreen(room) {
  els.lobbyRoomCode.textContent = room.code;
  const cat = getCategoryById(room.settings.categoryId);
  const sub = getSubtopicById(cat, room.settings.subtopicId);
  els.lobbyGameInfo.textContent = `${cat.name} (${sub.name}) • ${room.settings.pairsCount} זוגות`;
  els.hostStartOnlineBtn.hidden = !state.online.isHost;
  els.guestWaitingMsg.hidden = state.online.isHost;
  renderLobbyPlayers(room.players || {});
  showScreen('lobby');
}

function renderLobbyPlayers(playersObj) {
  els.lobbyPlayersList.replaceChildren();
  const list = Object.values(playersObj).sort((a, b) => (a.joinedAt || 0) - (b.joinedAt || 0));
  list.forEach((p) => {
    const li = document.createElement('li');
    li.textContent = `${p.isHost ? '👑 ' : '👤 '}${p.name}`;
    els.lobbyPlayersList.appendChild(li);
  });
}

async function handleHostStartOnlineGame() {
  if (!state.online.isHost || !state.online.roomCode) return;
  const catId = els.categorySelect.value;
  const subId = els.subcategorySelect.value;
  const pairsCount = Number(document.querySelector('input[name="pairs-count"]:checked').value);
  const category = getCategoryById(catId);
  const questionsPool = await loadQuestionsForSelection(catId, subId, pairsCount);
  const actualPairs = Math.min(pairsCount, questionsPool.length);

  // אסוף שחקנים מהלובי
  const playerItems = [...els.lobbyPlayersList.querySelectorAll('li')];
  if (playerItems.length < 1) return;

  // שמר סנכרון מלא דרך Room update
  const cards = buildBoardCards(category, actualPairs);
  await startOnlineRoomGame(state.online.roomCode, {
    categoryId: catId,
    subtopicId: subId,
    pairsCount: actualPairs,
    cards,
    questionsPool: questionsPool.slice(0, actualPairs),
  });
}

function handleOnlineRoomUpdate(room) {
  if (!room) {
    // החדר נסגר ע"י המארח
    cleanupOnlineRoom();
    showScreen('setup');
    return;
  }

  if (room.status === 'lobby') {
    renderLobbyPlayers(room.players || {});
    return;
  }

  if (room.status === 'playing' && els.gameScreen.hidden && room.gameInit) {
    const playersList = Object.values(room.players || {}).sort((a, b) => (a.joinedAt || 0) - (b.joinedAt || 0));
    const teams = playersList.map((p) => createTeamObj(p.name, false, p.id));
    startGameSession({
      mode: 'online',
      categoryId: room.gameInit.categoryId,
      subtopicId: room.gameInit.subtopicId,
      pairsCount: room.gameInit.pairsCount,
      teams,
      cards: room.gameInit.cards,
      questionsPool: room.gameInit.questionsPool,
    });
  }

  if (room.lastAction && room.lastAction.actionId !== state.online.lastProcessedActionId) {
    state.online.lastProcessedActionId = room.lastAction.actionId;
    applyOnlineAction(room.lastAction);
  }
}

function applyOnlineAction(action) {
  if (action.type === 'FLIP_CARD') {
    performCardFlip(action.payload.index);
  } else if (action.type === 'REVEAL_QUESTION') {
    revealQuestionStage();
  } else if (action.type === 'CHECK_ANSWER') {
    evaluateTriviaAnswer(action.payload.selectedIndex, action.payload.timedOut);
  } else if (action.type === 'FINISH_TURN') {
    finishLearningDialog();
  }
}

function isMyOnlineTurn() {
  if (state.mode !== 'online') return true;
  const activeTeam = state.teams[state.currentTurnIndex];
  return activeTeam && activeTeam.id === state.online.playerId;
}

async function cleanupOnlineRoom() {
  if (state.online.unsubscribe) {
    state.online.unsubscribe();
    state.online.unsubscribe = null;
  }
  await leaveOnlineRoom(state.online.roomCode, state.online.playerId, state.online.isHost);
  state.online.roomCode = null;
  state.online.isHost = false;
}

// ---------------- Core Gameplay ----------------

function updateGameUI() {
  const solvedPairs = state.cards.filter((c) => c.solved).length / 2;
  els.pairsFoundCount.textContent = String(solvedPairs);

  renderScoreboard(state.teams, state.currentTurnIndex);

  const activeTeam = state.teams[state.currentTurnIndex];
  const canClickBoard = !state.boardLocked
    && !(activeTeam && activeTeam.isBot)
    && isMyOnlineTurn();

  renderBoard(state.cards, state.pairsCount, handleCardClick, !canClickBoard);
}

function handleCardClick(index) {
  const activeTeam = state.teams[state.currentTurnIndex];
  if (state.boardLocked || (activeTeam && activeTeam.isBot) || !isMyOnlineTurn()) return;
  const card = state.cards[index];
  if (!card || card.flipped || card.solved) return;

  if (state.mode === 'online') {
    pushOnlineAction(state.online.roomCode, {
      type: 'FLIP_CARD',
      actorId: state.online.playerId,
      payload: { index },
    });
  } else {
    performCardFlip(index);
  }
}

function performCardFlip(index) {
  const card = state.cards[index];
  if (!card || card.flipped || card.solved) return;

  card.flipped = true;
  state.flippedIndices.push(index);
  sound.playFlip();

  if (state.bot) {
    state.bot.observeCard(index, card.pairId);
  }

  updateGameUI();

  if (state.flippedIndices.length === 2) {
    state.boardLocked = true;
    updateGameUI();

    const [idxA, idxB] = state.flippedIndices;
    const cardA = state.cards[idxA];
    const cardB = state.cards[idxB];

    if (cardA.pairId === cardB.pairId) {
      sound.playMatch();
      setTimeout(() => {
        openTriviaForPair(cardA.pairId);
      }, 450);
    } else {
      // לא נמצא זוג -> איפוס רצף ומעבר תור
      setTimeout(() => {
        cardA.flipped = false;
        cardB.flipped = false;
        state.flippedIndices = [];
        state.boardLocked = false;
        const team = state.teams[state.currentTurnIndex];
        team.streak = 0;
        advanceTurn();
      }, 950);
    }
  }
}

function advanceTurn() {
  state.currentTurnIndex = (state.currentTurnIndex + 1) % state.teams.length;
  updateGameUI();
  saveGameState(exportSerializableState());
  maybeTriggerBotTurn();
}

// ---------------- Trivia Modal & Timer ----------------

function openTriviaForPair(pairId) {
  const question = state.questionsPool[pairId];
  state.activePairId = pairId;
  state.activeQuestion = question;

  const activeTeam = state.teams[state.currentTurnIndex];
  const category = getCategoryById(state.categoryId);
  const baseSeconds = question.timer || (category.serious ? TIMERS.serious : TIMERS.normal);
  const hasMercy = Boolean(activeTeam.mercyActive);

  els.triviaDialogTitle.textContent = `שאלת טריוויה • ${activeTeam.name}`;
  els.mercyBadge.hidden = !hasMercy;
  els.triviaTimer.classList.remove('danger');
  els.timerSeconds.textContent = hasMercy ? '∞' : String(baseSeconds);

  els.triviaPreReveal.hidden = false;
  els.triviaQuestionStage.hidden = true;
  els.triviaFeedbackBanner.hidden = true;
  els.triviaCloseXBtn.hidden = true;
  els.learningContinueBtn.hidden = true;

  const canControl = isMyOnlineTurn() && !activeTeam.isBot;
  els.revealQuestionBtn.disabled = !canControl;

  if (!els.triviaDialog.open) {
    els.triviaDialog.showModal();
  }

  if (activeTeam.isBot) {
    setTimeout(() => {
      revealQuestionStage();
      setTimeout(() => {
        const chosen = state.bot.chooseAnswerIndex(question);
        evaluateTriviaAnswer(chosen, false);
      }, 1100);
    }, 700);
  }
}

function revealQuestionStage() {
  const question = state.activeQuestion;
  if (!question) return;

  const activeTeam = state.teams[state.currentTurnIndex];
  const category = getCategoryById(state.categoryId);
  const baseSeconds = question.timer || (category.serious ? TIMERS.serious : TIMERS.normal);
  const hasMercy = Boolean(activeTeam.mercyActive);

  els.triviaPreReveal.hidden = true;
  els.triviaQuestionStage.hidden = false;
  els.triviaQuestionText.textContent = question.question;

  els.triviaOptions.replaceChildren();
  const canAnswer = isMyOnlineTurn() && !activeTeam.isBot;

  question.options.forEach((optText, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `option-btn opt-color-${idx % 4}`;
    btn.textContent = optText;
    btn.disabled = !canAnswer;
    btn.addEventListener('click', () => {
      if (state.mode === 'online') {
        pushOnlineAction(state.online.roomCode, {
          type: 'CHECK_ANSWER',
          actorId: state.online.playerId,
          payload: { selectedIndex: idx, timedOut: false },
        });
      } else {
        evaluateTriviaAnswer(idx, false);
      }
    });
    els.triviaOptions.appendChild(btn);
  });

  if (!hasMercy) {
    startTimer(baseSeconds);
  }
}

function startTimer(seconds) {
  stopTimer();
  state.secondsLeft = seconds;
  els.timerSeconds.textContent = String(state.secondsLeft);
  els.triviaTimer.classList.toggle('danger', state.secondsLeft <= 5);

  state.timerInterval = setInterval(() => {
    state.secondsLeft -= 1;
    els.timerSeconds.textContent = String(Math.max(0, state.secondsLeft));
    els.triviaTimer.classList.toggle('danger', state.secondsLeft <= 5);

    if (state.secondsLeft <= 0) {
      stopTimer();
      const activeTeam = state.teams[state.currentTurnIndex];
      if (!activeTeam.isBot && isMyOnlineTurn()) {
        if (state.mode === 'online') {
          pushOnlineAction(state.online.roomCode, {
            type: 'CHECK_ANSWER',
            actorId: state.online.playerId,
            payload: { selectedIndex: -1, timedOut: true },
          });
        } else {
          evaluateTriviaAnswer(-1, true);
        }
      }
    }
  }, 1000);
}

function stopTimer() {
  if (state.timerInterval) {
    clearInterval(state.timerInterval);
    state.timerInterval = null;
  }
}

function evaluateTriviaAnswer(selectedIndex, timedOut) {
  stopTimer();
  const question = state.activeQuestion;
  if (!question) return;

  const optionBtns = [...els.triviaOptions.querySelectorAll('.option-btn')];
  optionBtns.forEach((btn, idx) => {
    btn.disabled = true;
    if (idx === question.correct) {
      btn.classList.add('correct');
    } else if (idx === selectedIndex) {
      btn.classList.add('wrong');
    } else {
      btn.classList.add('dimmed');
    }
  });

  const isCorrect = !timedOut && selectedIndex === question.correct;
  const activeTeam = state.teams[state.currentTurnIndex];
  const category = getCategoryById(state.categoryId);

  // גלגל הצלה נוצל בשאלה זו
  activeTeam.mercyActive = false;

  els.triviaFeedbackBanner.hidden = false;
  els.triviaFeedbackBanner.classList.toggle('is-correct', isCorrect);
  els.triviaFeedbackBanner.classList.toggle('is-wrong', !isCorrect);
  els.triviaExplanation.textContent = question.explanation || '';

  const [idxA, idxB] = state.flippedIndices;

  if (isCorrect) {
    sound.playCorrect();
    activeTeam.score += 1;
    activeTeam.pairsFound += 1;
    activeTeam.correctAnswers += 1;
    activeTeam.streak += 1;
    activeTeam.consecutiveMistakes = 0;

    state.cards[idxA].solved = true;
    state.cards[idxB].solved = true;
    if (state.bot) state.bot.forgetSolvedPair(state.activePairId);

    els.triviaResultMsg.textContent = '✅ תשובה נכונה! +1 נקודה והתור נשאר אצלכם!';
    if (activeTeam.streak >= 3) {
      showStreakToast(activeTeam.streak);
    }

    setTimeout(() => {
      completeTriviaResolution(true);
    }, 1350);
  } else {
    sound.playWrong();
    activeTeam.mistakes += 1;
    activeTeam.streak = 0;
    activeTeam.consecutiveMistakes += 1;

    if (activeTeam.consecutiveMistakes >= 5) {
      activeTeam.mercyActive = true;
      activeTeam.consecutiveMistakes = 0;
    }

    const correctText = question.options[question.correct];
    els.triviaResultMsg.textContent = timedOut
      ? `⏰ נגמר הזמן! התשובה הנכונה: ${correctText}`
      : `❌ טעות! התשובה הנכונה: ${correctText}`;

    // מצב למידה בנושאים רציניים (כשהשחקן האנושי טעה)
    if (category.serious && !activeTeam.isBot) {
      els.triviaCloseXBtn.hidden = false;
      els.learningContinueBtn.hidden = false;
      const canFinish = isMyOnlineTurn();
      els.triviaCloseXBtn.disabled = !canFinish;
      els.learningContinueBtn.disabled = !canFinish;
    } else {
      setTimeout(() => {
        completeTriviaResolution(false);
      }, 1700);
    }
  }
}

function finishLearningDialog() {
  if (state.mode === 'online' && isMyOnlineTurn() && !els.learningContinueBtn.hidden) {
    pushOnlineAction(state.online.roomCode, {
      type: 'FINISH_TURN',
      actorId: state.online.playerId,
    });
    return;
  }
  completeTriviaResolution(false);
}

function completeTriviaResolution(keptTurn) {
  closeTriviaDialogSafe();
  const [idxA, idxB] = state.flippedIndices;

  if (!keptTurn && idxA !== undefined && idxB !== undefined) {
    state.cards[idxA].flipped = false;
    state.cards[idxB].flipped = false;
  }

  state.flippedIndices = [];
  state.boardLocked = false;
  state.activePairId = null;
  state.activeQuestion = null;

  const allSolved = state.cards.every((c) => c.solved);
  if (allSolved) {
    endGame();
    return;
  }

  if (!keptTurn) {
    advanceTurn();
  } else {
    updateGameUI();
    saveGameState(exportSerializableState());
    maybeTriggerBotTurn();
  }
}

function closeTriviaDialogSafe() {
  if (els.triviaDialog.open) {
    els.triviaDialog.close();
  }
}

// ---------------- Bot Turn ----------------

function maybeTriggerBotTurn() {
  const activeTeam = state.teams[state.currentTurnIndex];
  if (!activeTeam || !activeTeam.isBot || state.finished) return;

  state.boardLocked = true;
  updateGameUI();

  setTimeout(() => {
    const firstIdx = state.bot.chooseFirstCard(state.cards);
    if (firstIdx < 0) return;
    performCardFlip(firstIdx);

    setTimeout(() => {
      const secondIdx = state.bot.chooseSecondCard(state.cards, firstIdx);
      if (secondIdx < 0) return;
      performCardFlip(secondIdx);
    }, 650);
  }, 650);
}

// ---------------- End Game & Podium ----------------

function endGame() {
  state.finished = true;
  clearSavedGameState();
  sound.playVictory();
  launchConfetti();

  const durationMinutes = Math.max(1, Math.round((Date.now() - state.startedAt) / 60000));
  sendAnalyticsEvent('game_end', {
    mode: state.mode,
    categoryId: state.categoryId,
    subtopicId: state.subtopicId,
    pairsCount: state.pairsCount,
    durationMinutes,
  });

  showScreen('end');
  renderPodium(state.teams);
}

init();
