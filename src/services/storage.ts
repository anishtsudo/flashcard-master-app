import AsyncStorage from '@react-native-async-storage/async-storage';
import { Deck, Flashcard, StudySession } from '../types';

const DECKS_KEY = '@flashcard_decks';
const CARDS_KEY = '@flashcard_cards';
const SESSIONS_KEY = '@flashcard_sessions';

// Deck operations
export const getAllDecks = async (): Promise<Deck[]> => {
  try {
    const data = await AsyncStorage.getItem(DECKS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading decks:', error);
    return [];
  }
};

export const saveDeck = async (deck: Deck): Promise<void> => {
  try {
    const decks = await getAllDecks();
    const index = decks.findIndex(d => d.id === deck.id);
    
    if (index >= 0) {
      decks[index] = { ...deck, updatedAt: Date.now() };
    } else {
      decks.push(deck);
    }
    
    await AsyncStorage.setItem(DECKS_KEY, JSON.stringify(decks));
  } catch (error) {
    console.error('Error saving deck:', error);
    throw error;
  }
};

export const deleteDeck = async (deckId: string): Promise<void> => {
  try {
    const decks = await getAllDecks();
    const filtered = decks.filter(d => d.id !== deckId);
    await AsyncStorage.setItem(DECKS_KEY, JSON.stringify(filtered));
    
    // Also delete all cards in this deck
    const cards = await getAllCards();
    const filteredCards = cards.filter(c => c.deckId !== deckId);
    await AsyncStorage.setItem(CARDS_KEY, JSON.stringify(filteredCards));
  } catch (error) {
    console.error('Error deleting deck:', error);
    throw error;
  }
};

// Card operations
export const getAllCards = async (): Promise<Flashcard[]> => {
  try {
    const data = await AsyncStorage.getItem(CARDS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading cards:', error);
    return [];
  }
};

export const getCardsByDeck = async (deckId: string): Promise<Flashcard[]> => {
  const cards = await getAllCards();
  return cards.filter(card => card.deckId === deckId);
};

export const saveCard = async (card: Flashcard): Promise<void> => {
  try {
    const cards = await getAllCards();
    const index = cards.findIndex(c => c.id === card.id);
    
    if (index >= 0) {
      cards[index] = card;
    } else {
      cards.push(card);
    }
    
    await AsyncStorage.setItem(CARDS_KEY, JSON.stringify(cards));
  } catch (error) {
    console.error('Error saving card:', error);
    throw error;
  }
};

export const deleteCard = async (cardId: string): Promise<void> => {
  try {
    const cards = await getAllCards();
    const filtered = cards.filter(c => c.id !== cardId);
    await AsyncStorage.setItem(CARDS_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error('Error deleting card:', error);
    throw error;
  }
};

// Study session operations
export const saveStudySession = async (session: StudySession): Promise<void> => {
  try {
    const sessions = await getAllStudySessions();
    sessions.push(session);
    await AsyncStorage.setItem(SESSIONS_KEY, JSON.stringify(sessions));
  } catch (error) {
    console.error('Error saving study session:', error);
    throw error;
  }
};

export const getAllStudySessions = async (): Promise<StudySession[]> => {
  try {
    const data = await AsyncStorage.getItem(SESSIONS_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error('Error loading study sessions:', error);
    return [];
  }
};

export const getStudySessionsByDeck = async (deckId: string): Promise<StudySession[]> => {
  const sessions = await getAllStudySessions();
  return sessions.filter(session => session.deckId === deckId);
};

