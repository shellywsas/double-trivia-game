import { BOT_DIFFICULTIES } from './config.js';

export class BotPlayer {
  constructor(difficulty = 'medium') {
    this.difficulty = BOT_DIFFICULTIES[difficulty] ? difficulty : 'medium';
    this.memory = new Map(); // cardIndex -> pairId
  }

  reset() {
    this.memory.clear();
  }

  observeCard(cardIndex, pairId) {
    const { memoryChance } = BOT_DIFFICULTIES[this.difficulty];
    if (Math.random() <= memoryChance) {
      this.memory.set(cardIndex, pairId);
    }
  }

  forgetSolvedPair(pairId) {
    for (const [idx, pid] of this.memory.entries()) {
      if (pid === pairId) {
        this.memory.delete(idx);
      }
    }
  }

  chooseFirstCard(cards) {
    const available = cards
      .map((card, idx) => ({ card, idx }))
      .filter(({ card }) => !card.solved && !card.flipped);

    // בדוק אם הבוט זוכר זוג שלם
    const seenByPair = new Map();
    for (const [idx, pairId] of this.memory.entries()) {
      if (cards[idx] && !cards[idx].solved && !cards[idx].flipped) {
        if (seenByPair.has(pairId)) {
          return seenByPair.get(pairId);
        }
        seenByPair.set(pairId, idx);
      }
    }

    const randomPick = available[Math.floor(Math.random() * available.length)];
    return randomPick ? randomPick.idx : -1;
  }

  chooseSecondCard(cards, firstIndex) {
    const firstCard = cards[firstIndex];
    if (!firstCard) return -1;

    // חפש התאמה בזיכרון של הבוט
    for (const [idx, pairId] of this.memory.entries()) {
      if (idx !== firstIndex && pairId === firstCard.pairId && cards[idx] && !cards[idx].solved && !cards[idx].flipped) {
        return idx;
      }
    }

    const available = cards
      .map((card, idx) => ({ card, idx }))
      .filter(({ card, idx }) => idx !== firstIndex && !card.solved && !card.flipped);

    const randomPick = available[Math.floor(Math.random() * available.length)];
    return randomPick ? randomPick.idx : -1;
  }

  chooseAnswerIndex(question) {
    const { triviaChance } = BOT_DIFFICULTIES[this.difficulty];
    if (Math.random() <= triviaChance) {
      return question.correct;
    }
    const wrongIndices = question.options
      .map((_, idx) => idx)
      .filter((idx) => idx !== question.correct);
    return wrongIndices[Math.floor(Math.random() * wrongIndices.length)];
  }
}
