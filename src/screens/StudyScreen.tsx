import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Alert,
} from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import * as Haptics from 'expo-haptics';
import { RootStackParamList, Flashcard, StudySession } from '../types';
import { getCardsByDeck, saveCard, saveStudySession } from '../services/storage';
import { getCardsToStudy, calculateNextReview } from '../utils/spacedRepetition';

type Props = StackScreenProps<RootStackParamList, 'Study'>;

const StudyScreen: React.FC<Props> = ({ route, navigation }) => {
  const { deckId } = route.params;
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [flipAnimation] = useState(new Animated.Value(0));
  const [session, setSession] = useState<StudySession>({
    deckId,
    startTime: Date.now(),
    cardsStudied: 0,
    correctAnswers: 0,
    incorrectAnswers: 0,
  });

  useEffect(() => {
    loadCards();
  }, []);

  const loadCards = async () => {
    const allCards = await getCardsByDeck(deckId);
    const studyCards = getCardsToStudy(allCards, 20);
    
    if (studyCards.length === 0) {
      Alert.alert(
        'All Done!',
        'You\'ve reviewed all due cards in this deck. Great job!',
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
      return;
    }
    
    setCards(studyCards);
  };

  const flipCard = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    
    Animated.timing(flipAnimation, {
      toValue: isFlipped ? 0 : 180,
      duration: 300,
      useNativeDriver: true,
    }).start();
    
    setIsFlipped(!isFlipped);
  };

  const handleAnswer = async (quality: number) => {
    if (!isFlipped) {
      Alert.alert('Flip First', 'Please flip the card to see the answer before rating.');
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    const currentCard = cards[currentIndex];
    const updates = calculateNextReview(currentCard, quality);
    const updatedCard = { ...currentCard, ...updates };
    
    await saveCard(updatedCard);

    // Update session stats
    const newSession = {
      ...session,
      cardsStudied: session.cardsStudied + 1,
      correctAnswers: quality >= 3 ? session.correctAnswers + 1 : session.correctAnswers,
      incorrectAnswers: quality < 3 ? session.incorrectAnswers + 1 : session.incorrectAnswers,
    };
    setSession(newSession);

    // Move to next card or finish
    if (currentIndex + 1 < cards.length) {
      setCurrentIndex(currentIndex + 1);
      setIsFlipped(false);
      flipAnimation.setValue(0);
    } else {
      // Session complete
      const finalSession = { ...newSession, endTime: Date.now() };
      await saveStudySession(finalSession);
      
      Alert.alert(
        'Session Complete!',
        `You studied ${finalSession.cardsStudied} cards!\n\n` +
        `✓ Correct: ${finalSession.correctAnswers}\n` +
        `✗ Incorrect: ${finalSession.incorrectAnswers}`,
        [{ text: 'OK', onPress: () => navigation.goBack() }]
      );
    }
  };

  if (cards.length === 0) {
    return (
      <View style={styles.container}>
        <Text style={styles.loadingText}>Loading cards...</Text>
      </View>
    );
  }

  const currentCard = cards[currentIndex];
  const progress = ((currentIndex + 1) / cards.length) * 100;

  const frontInterpolate = flipAnimation.interpolate({
    inputRange: [0, 180],
    outputRange: ['0deg', '180deg'],
  });

  const backInterpolate = flipAnimation.interpolate({
    inputRange: [0, 180],
    outputRange: ['180deg', '360deg'],
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.progressText}>
          Card {currentIndex + 1} of {cards.length}
        </Text>
        <View style={styles.progressBar}>
          <View style={[styles.progressFill, { width: `${progress}%` }]} />
        </View>
      </View>

      <View style={styles.cardContainer}>
        <TouchableOpacity
          style={styles.cardTouchable}
          onPress={flipCard}
          activeOpacity={0.9}
        >
          <Animated.View
            style={[
              styles.card,
              styles.cardFront,
              {
                transform: [{ rotateY: frontInterpolate }],
                opacity: flipAnimation.interpolate({
                  inputRange: [0, 90, 180],
                  outputRange: [1, 0, 0],
                }),
              },
            ]}
          >
            <Text style={styles.cardLabel}>Question</Text>
            <Text style={styles.cardText}>{currentCard.front}</Text>
            <Text style={styles.tapHint}>Tap to flip</Text>
          </Animated.View>

          <Animated.View
            style={[
              styles.card,
              styles.cardBack,
              {
                transform: [{ rotateY: backInterpolate }],
                opacity: flipAnimation.interpolate({
                  inputRange: [0, 90, 180],
                  outputRange: [0, 0, 1],
                }),
              },
            ]}
          >
            <Text style={styles.cardLabel}>Answer</Text>
            <Text style={styles.cardText}>{currentCard.back}</Text>
            <Text style={styles.tapHint}>Tap to flip</Text>
          </Animated.View>
        </TouchableOpacity>
      </View>

      {isFlipped && (
        <View style={styles.buttonContainer}>
          <TouchableOpacity
            style={[styles.answerButton, styles.wrongButton]}
            onPress={() => handleAnswer(1)}
          >
            <Text style={styles.buttonEmoji}>😰</Text>
            <Text style={styles.buttonLabel}>Hard</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.answerButton, styles.okayButton]}
            onPress={() => handleAnswer(3)}
          >
            <Text style={styles.buttonEmoji}>🤔</Text>
            <Text style={styles.buttonLabel}>Good</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.answerButton, styles.correctButton]}
            onPress={() => handleAnswer(5)}
          >
            <Text style={styles.buttonEmoji}>🎉</Text>
            <Text style={styles.buttonLabel}>Easy</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  header: {
    padding: 16,
    backgroundColor: '#fff',
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
  },
  progressText: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
    textAlign: 'center',
  },
  progressBar: {
    height: 8,
    backgroundColor: '#e5e7eb',
    borderRadius: 4,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: '#6366f1',
    borderRadius: 4,
  },
  cardContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  cardTouchable: {
    width: '100%',
    height: 400,
  },
  card: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    backgroundColor: '#fff',
    borderRadius: 16,
    padding: 32,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 8,
    backfaceVisibility: 'hidden',
  },
  cardFront: {},
  cardBack: {},
  cardLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6366f1',
    textTransform: 'uppercase',
    marginBottom: 16,
  },
  cardText: {
    fontSize: 24,
    fontWeight: '600',
    color: '#1f2937',
    textAlign: 'center',
    flex: 1,
  },
  tapHint: {
    fontSize: 14,
    color: '#9ca3af',
    marginTop: 16,
  },
  buttonContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  answerButton: {
    flex: 1,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  wrongButton: {
    backgroundColor: '#fef2f2',
    borderWidth: 2,
    borderColor: '#ef4444',
  },
  okayButton: {
    backgroundColor: '#fef9f3',
    borderWidth: 2,
    borderColor: '#f59e0b',
  },
  correctButton: {
    backgroundColor: '#f0fdf4',
    borderWidth: 2,
    borderColor: '#10b981',
  },
  buttonEmoji: {
    fontSize: 32,
    marginBottom: 4,
  },
  buttonLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#374151',
  },
  loadingText: {
    fontSize: 18,
    color: '#9ca3af',
    textAlign: 'center',
    marginTop: 100,
  },
});

export default StudyScreen;

