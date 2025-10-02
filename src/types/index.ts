export interface Flashcard {
  id: string;
  front: string;
  back: string;
  deckId: string;
  lastReviewed?: number;
  nextReview?: number;
  easeFactor: number;
  interval: number;
  repetitions: number;
  correct: number;
  incorrect: number;
}

export interface Deck {
  id: string;
  name: string;
  description: string;
  color: string;
  createdAt: number;
  updatedAt: number;
}

export interface StudySession {
  deckId: string;
  startTime: number;
  endTime?: number;
  cardsStudied: number;
  correctAnswers: number;
  incorrectAnswers: number;
}

export type RootStackParamList = {
  Tabs: undefined;
  DeckDetail: { deckId: string };
  AddEditDeck: { deckId?: string };
  AddEditCard: { deckId: string; cardId?: string };
  Study: { deckId: string };
};

export type TabParamList = {
  Home: undefined;
  Stats: undefined;
};

