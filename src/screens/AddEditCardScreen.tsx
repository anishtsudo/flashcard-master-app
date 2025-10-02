import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
} from 'react-native';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList, Flashcard } from '../types';
import { saveCard, getCardsByDeck } from '../services/storage';

type Props = StackScreenProps<RootStackParamList, 'AddEditCard'>;

const AddEditCardScreen: React.FC<Props> = ({ route, navigation }) => {
  const { deckId, cardId } = route.params;
  const [front, setFront] = useState('');
  const [back, setBack] = useState('');

  useEffect(() => {
    if (cardId) {
      loadCard();
    }
  }, [cardId]);

  const loadCard = async () => {
    const cards = await getCardsByDeck(deckId);
    const card = cards.find(c => c.id === cardId);
    if (card) {
      setFront(card.front);
      setBack(card.back);
    }
  };

  const handleSave = async () => {
    if (!front.trim() || !back.trim()) {
      Alert.alert('Error', 'Please fill in both front and back of the card');
      return;
    }

    const card: Flashcard = {
      id: cardId || Date.now().toString(),
      front: front.trim(),
      back: back.trim(),
      deckId,
      easeFactor: 2.5,
      interval: 0,
      repetitions: 0,
      correct: cardId ? undefined : 0,
      incorrect: cardId ? undefined : 0,
    } as Flashcard;

    // If editing, preserve existing stats
    if (cardId) {
      const cards = await getCardsByDeck(deckId);
      const existingCard = cards.find(c => c.id === cardId);
      if (existingCard) {
        card.correct = existingCard.correct;
        card.incorrect = existingCard.incorrect;
        card.lastReviewed = existingCard.lastReviewed;
        card.nextReview = existingCard.nextReview;
        card.easeFactor = existingCard.easeFactor;
        card.interval = existingCard.interval;
        card.repetitions = existingCard.repetitions;
      }
    }

    await saveCard(card);
    navigation.goBack();
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.form}>
        <Text style={styles.label}>Front (Question) *</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={front}
          onChangeText={setFront}
          placeholder="Enter the question or prompt"
          placeholderTextColor="#9ca3af"
          multiline
          numberOfLines={4}
        />

        <Text style={styles.label}>Back (Answer) *</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={back}
          onChangeText={setBack}
          placeholder="Enter the answer"
          placeholderTextColor="#9ca3af"
          multiline
          numberOfLines={4}
        />

        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.saveButtonText}>
            {cardId ? 'Update Card' : 'Create Card'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  form: {
    padding: 16,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: '#374151',
    marginBottom: 8,
    marginTop: 16,
  },
  input: {
    backgroundColor: '#fff',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    borderWidth: 1,
    borderColor: '#d1d5db',
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  saveButton: {
    backgroundColor: '#6366f1',
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
    marginTop: 32,
    marginBottom: 32,
  },
  saveButtonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default AddEditCardScreen;

