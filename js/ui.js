import { getDesktopColumns } from './config.js';

export const els = {
  setupScreen: document.getElementById('setup-screen'),
  lobbyScreen: document.getElementById('lobby-screen'),
  gameScreen: document.getElementById('game-screen'),
  endScreen: document.getElementById('end-screen'),

  soundToggleBtn: document.getElementById('sound-toggle-btn'),
  exitGameBtn: document.getElementById('exit-game-btn'),

  resumeContainer: document.getElementById('resume-container'),
  resumeDetails: document.getElementById('resume-details'),
  resumeGameBtn: document.getElementById('resume-game-btn'),
  discardSaveBtn: document.getElementById('discard-save-btn'),

  setupForm: document.getElementById('setup-form'),
  modeRadios: document.querySelectorAll('input[name="game-mode"]'),
  localOptions: document.getElementById('local-options'),
  botOptions: document.getElementById('bot-options'),
  onlineOptions: document.getElementById('online-options'),
  playerCountSelect: document.getElementById('player-count-select'),
  teamNamesContainer: document.getElementById('team-names-container'),
  botPlayerName: document.getElementById('bot-player-name'),
  botDifficultySelect: document.getElementById('bot-difficulty-select'),

  onlinePlayerName: document.getElementById('online-player-name'),
  onlineHostTab: document.getElementById('online-host-tab'),
  onlineGuestTab: document.getElementById('online-guest-tab'),
  onlineGuestJoin: document.getElementById('online-guest-join'),
  roomCodeInput: document.getElementById('room-code-input'),
  joinRoomBtn: document.getElementById('join-room-btn'),
  onlineStatusNote: document.getElementById('online-status-note'),

  categorySelect: document.getElementById('category-select'),
  subcategoryRow: document.getElementById('subcategory-row'),
  subcategorySelect: document.getElementById('subcategory-select'),
  topicMetaBadge: document.getElementById('topic-meta-badge'),
  startGameBtn: document.getElementById('start-game-btn'),

  lobbyRoomCode: document.getElementById('lobby-room-code'),
  copyRoomCodeBtn: document.getElementById('copy-room-code-btn'),
  lobbyGameInfo: document.getElementById('lobby-game-info'),
  lobbyPlayersList: document.getElementById('lobby-players-list'),
  hostStartOnlineBtn: document.getElementById('host-start-online-btn'),
  guestWaitingMsg: document.getElementById('guest-waiting-msg'),
  leaveLobbyBtn: document.getElementById('leave-lobby-btn'),

  currentTurnName: document.getElementById('current-turn-name'),
  pairsFoundCount: document.getElementById('pairs-found-count'),
  pairsTotalCount: document.getElementById('pairs-total-count'),
  onlineRoomPill: document.getElementById('online-room-pill'),
  hudRoomCode: document.getElementById('hud-room-code'),
  scoreboard: document.getElementById('scoreboard'),
  streakToast: document.getElementById('streak-toast'),
  gameBoard: document.getElementById('game-board'),

  triviaDialog: document.getElementById('trivia-dialog'),
  triviaTimer: document.getElementById('trivia-timer'),
  timerSeconds: document.getElementById('timer-seconds'),
  mercyBadge: document.getElementById('mercy-badge'),
  triviaCloseXBtn: document.getElementById('trivia-close-x-btn'),
  triviaDialogTitle: document.getElementById('trivia-dialog-title'),
  triviaPreReveal: document.getElementById('trivia-pre-reveal'),
  revealQuestionBtn: document.getElementById('reveal-question-btn'),
  triviaQuestionStage: document.getElementById('trivia-question-stage'),
  triviaQuestionText: document.getElementById('trivia-question-text'),
  triviaOptions: document.getElementById('trivia-options'),
  triviaFeedbackBanner: document.getElementById('trivia-feedback-banner'),
  triviaResultMsg: document.getElementById('trivia-result-msg'),
  triviaExplanation: document.getElementById('trivia-explanation'),
  learningContinueBtn: document.getElementById('learning-continue-btn'),

  podiumContainer: document.getElementById('podium-container'),
  finalStatsTableWrap: document.getElementById('final-stats-table-wrap'),
  feedbackForm: document.getElementById('feedback-form'),
  feedbackText: document.getElementById('feedback-text'),
  feedbackStatus: document.getElementById('feedback-status'),
  playAgainBtn: document.getElementById('play-again-btn'),
  confettiCanvas: document.getElementById('confetti-canvas'),
};

export function showScreen(screenName) {
  const map = {
    setup: els.setupScreen,
    lobby: els.lobbyScreen,
    game: els.gameScreen,
    end: els.endScreen,
  };
  Object.entries(map).forEach(([key, node]) => {
    const active = key === screenName;
    node.hidden = !active;
    node.classList.toggle('active', active);
  });
  els.exitGameBtn.hidden = screenName === 'setup';
}

export function renderTeamNameInputs(count) {
  els.teamNamesContainer.replaceChildren();
  const isSolo = count === 1;
  for (let i = 0; i < count; i += 1) {
    const wrap = document.createElement('div');
    wrap.className = 'field-row';

    const label = document.createElement('label');
    label.htmlFor = `team-name-input-${i}`;
    label.textContent = isSolo ? 'שם השחקן:' : `שם קבוצה ${i + 1}:`;

    const input = document.createElement('input');
    input.type = 'text';
    input.id = `team-name-input-${i}`;
    input.className = 'form-control team-name-input';
    input.maxLength = 20;
    input.value = isSolo ? 'שחקן 1' : `קבוצה ${i + 1}`;

    wrap.append(label, input);
    els.teamNamesContainer.appendChild(wrap);
  }
}

export function renderScoreboard(teams, currentTurnIndex) {
  els.scoreboard.replaceChildren();
  teams.forEach((team, idx) => {
    const card = document.createElement('div');
    card.className = `score-card${idx === currentTurnIndex ? ' active-turn' : ''}`;

    const top = document.createElement('div');
    top.className = 'score-card-top';

    const nameSpan = document.createElement('span');
    nameSpan.className = 'team-name';
    nameSpan.textContent = team.isBot ? `🤖 ${team.name}` : team.name;

    const scoreSpan = document.createElement('span');
    scoreSpan.className = 'team-score';
    scoreSpan.textContent = String(team.score);

    top.append(nameSpan, scoreSpan);
    card.appendChild(top);

    const badges = document.createElement('div');
    badges.className = 'team-badges';

    if (team.streak >= 3) {
      const streakBadge = document.createElement('span');
      streakBadge.className = 'badge-streak';
      streakBadge.textContent = `🔥 ${team.streak} ברצף`;
      badges.appendChild(streakBadge);
    }

    if (team.mercyActive) {
      const mercyBadge = document.createElement('span');
      mercyBadge.className = 'badge-mercy';
      mercyBadge.textContent = '🛟 זמן חופשי ∞';
      badges.appendChild(mercyBadge);
    }

    if (badges.childElementCount > 0) {
      card.appendChild(badges);
    }

    els.scoreboard.appendChild(card);
  });

  const activeTeam = teams[currentTurnIndex];
  els.currentTurnName.textContent = activeTeam ? activeTeam.name : '';
}

export function renderBoard(cards, pairsCount, onCardClick, isBoardLocked) {
  const cols = getDesktopColumns(pairsCount);
  els.gameBoard.dataset.cols = String(cols);
  els.gameBoard.replaceChildren();

  cards.forEach((card, index) => {
    const colLetter = String.fromCharCode(65 + (index % cols));
    const rowNumber = Math.floor(index / cols) + 1;
    const coord = `${colLetter}${rowNumber}`;

    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'memory-card';
    if (card.flipped) btn.classList.add('flipped');
    if (card.solved) btn.classList.add('solved');
    btn.dataset.index = String(index);
    btn.setAttribute('aria-label', card.solved || card.flipped ? `קלף ${coord}: ${card.icon}` : `קלף הפוך ${coord}`);
    btn.disabled = card.solved || card.flipped || isBoardLocked;

    const back = document.createElement('span');
    back.className = 'card-face card-back';
    const coordEl = document.createElement('span');
    coordEl.className = 'card-coord';
    coordEl.textContent = coord;
    const markEl = document.createElement('span');
    markEl.className = 'card-back-mark';
    markEl.textContent = '❓';
    back.append(coordEl, markEl);

    const front = document.createElement('span');
    front.className = 'card-face card-front';
    front.textContent = card.icon;

    btn.append(back, front);
    btn.addEventListener('click', () => onCardClick(index));
    els.gameBoard.appendChild(btn);
  });
}

let streakToastTimer = null;
export function showStreakToast(streakCount) {
  if (streakToastTimer) clearTimeout(streakToastTimer);
  els.streakToast.textContent = `🔥 אש! ${streakCount} ברצף! 🔥`;
  els.streakToast.hidden = false;
  streakToastTimer = setTimeout(() => {
    els.streakToast.hidden = true;
  }, 2400);
}

export function renderPodium(teams) {
  const sorted = [...teams].sort((a, b) => {
    if (b.score !== a.score) return b.score - a.score;
    return (a.mistakes || 0) - (b.mistakes || 0);
  });

  // הקצאת דירוג כולל טיפול בתיקו
  let currentRank = 1;
  const ranked = sorted.map((team, idx) => {
    if (idx > 0 && team.score < sorted[idx - 1].score) {
      currentRank = idx + 1;
    }
    return { ...team, rank: currentRank };
  });

  // חשיפה מהמקום האחרון לראשון
  els.podiumContainer.replaceChildren();
  const medal = { 1: '🥇', 2: '🥈', 3: '🥉' };

  const steps = ranked.map((team) => {
    const step = document.createElement('div');
    step.className = `podium-step rank-${team.rank}`;

    const rankEl = document.createElement('div');
    rankEl.style.fontSize = '1.8rem';
    rankEl.textContent = medal[team.rank] || `#${team.rank}`;

    const nameEl = document.createElement('strong');
    nameEl.textContent = team.name;

    const scoreEl = document.createElement('div');
    scoreEl.textContent = `${team.score} נקודות`;

    step.append(rankEl, nameEl, scoreEl);
    els.podiumContainer.appendChild(step);
    return step;
  });

  // אנימציה מדורגת מהסוף להתחלה
  const reversedIndices = steps.map((_, i) => i).reverse();
  reversedIndices.forEach((stepIdx, revealOrder) => {
    setTimeout(() => {
      steps[stepIdx].classList.add('revealed');
    }, 350 * (revealOrder + 1));
  });

  // טבלת פירוט
  const table = document.createElement('table');
  table.className = 'stats-table';
  const thead = document.createElement('thead');
  const headRow = document.createElement('tr');
  ['דירוג', 'שחקן / קבוצה', 'נקודות', 'זוגות שנמצאו', 'תשובות נכונות', 'טעויות'].forEach((h) => {
    const th = document.createElement('th');
    th.scope = 'col';
    th.textContent = h;
    headRow.appendChild(th);
  });
  thead.appendChild(headRow);

  const tbody = document.createElement('tbody');
  ranked.forEach((team) => {
    const tr = document.createElement('tr');
    [
      medal[team.rank] || `#${team.rank}`,
      team.name,
      String(team.score),
      String(team.pairsFound || 0),
      String(team.correctAnswers || 0),
      String(team.mistakes || 0),
    ].forEach((val) => {
      const td = document.createElement('td');
      td.textContent = val;
      tr.appendChild(td);
    });
    tbody.appendChild(tr);
  });

  table.append(thead, tbody);
  els.finalStatsTableWrap.replaceChildren(table);
}

export function launchConfetti() {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reducedMotion) return;

  const canvas = els.confettiCanvas;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#fbbf24', '#6366f1', '#10b981', '#ef4444', '#ec4899', '#38bdf8'];
  const pieces = Array.from({ length: 110 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * -canvas.height,
    w: 7 + Math.random() * 6,
    h: 10 + Math.random() * 8,
    vy: 2.5 + Math.random() * 4,
    vx: -2 + Math.random() * 4,
    rot: Math.random() * Math.PI * 2,
    vRot: -0.1 + Math.random() * 0.2,
    color: colors[Math.floor(Math.random() * colors.length)],
  }));

  let frameCount = 0;
  function tick() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.vRot;
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
      ctx.restore();
    });
    frameCount += 1;
    if (frameCount < 210) {
      requestAnimationFrame(tick);
    } else {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
    }
  }
  requestAnimationFrame(tick);
}
