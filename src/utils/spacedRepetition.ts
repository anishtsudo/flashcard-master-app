import { Flashcard } from '../types';

/**
 * SM-2 Algorithm for spaced repetition
 * Based on SuperMemo 2 algorithm
 */

export const calculateNextReview = (
  card: Flashcard,
  quality: number // 0-5 scale (0=complete blackout, 5=perfect response)
): Partial<Flashcard> => {
  let { easeFactor, interval, repetitions } = card;
  
  // Update ease factor
  easeFactor = Math.max(1.3, easeFactor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
  
  // Update interval and repetitions
  if (quality < 3) {
    // Incorrect response - reset
    repetitions = 0;
    interval = 1;
  } else {
    // Correct response
    repetitions += 1;
    
    if (repetitions === 1) {
      interval = 1;
    } else if (repetitions === 2) {
      interval = 6;
    } else {
      interval = Math.round(interval * easeFactor);
    }
  }
  
  // Calculate next review date (in milliseconds)
  const now = Date.now();
  const nextReview = now + (interval * 24 * 60 * 60 * 1000);
  
  return {
    easeFactor,
    interval,
    repetitions,
    lastReviewed: now,
    nextReview,
    correct: quality >= 3 ? card.correct + 1 : card.correct,
    incorrect: quality < 3 ? card.incorrect + 1 : card.incorrect,
  };
};

export const getDueCards = (cards: Flashcard[]): Flashcard[] => {
  const now = Date.now();
  return cards.filter(card => !card.nextReview || card.nextReview <= now);
};

export const getCardsToStudy = (cards: Flashcard[], limit: number = 20): Flashcard[] => {
  const dueCards = getDueCards(cards);
  
  // Sort by nextReview date (oldest first), then by cards never reviewed
  dueCards.sort((a, b) => {
    if (!a.nextReview && !b.nextReview) return 0;
    if (!a.nextReview) return -1;
    if (!b.nextReview) return 1;
    return a.nextReview - b.nextReview;
  });
  
  return dueCards.slice(0, limit);
};

