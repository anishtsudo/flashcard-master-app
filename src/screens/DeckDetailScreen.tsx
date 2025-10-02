import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { StackScreenProps } from '@react-navigation/stack';
import { RootStackParamList, Deck, Flashcard } from '../types';
import { getAllDecks, getCardsByDeck, deleteCard } from '../services/storage';
import { getDueCards } from '../utils/spacedRepetition';

type Props = StackScreenProps<RootStackParamList, 'DeckDetail'>;

const DeckDetailScreen: React.FC<Props> = ({ route, navigation }) => {
  const { deckId } = route.params;
  const [deck, setDeck] = useState<Deck | null>(null);
  const [cards, setCards] = useState<Flashcard[]>([]);
  const [dueCount, setDueCount] = useState(0);

  const loadData = async () => {
    const decks = await getAllDecks();
    const foundDeck = decks.find(d => d.id === deckId);
    setDeck(foundDeck || null);

    const deckCards = await getCardsByDeck(deckId);
    setCards(deckCards);
    
    const due = getDueCards(deckCards);
    setDueCount(due.length);
  };

  useFocusEffect(
    useCallback(() => {
      loadData();
    }, [deckId])
  );

  const handleDeleteCard = (card: Flashcard) => {
    Alert.alert(
      'Delete Card',
      'Are you sure you want to delete this card?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            await deleteCard(card.id);
            loadData();
          },
        },
      ]
    );
  };

  const handleStudy = () => {
    if (cards.length === 0) {
      Alert.alert('No Cards', 'Add some cards to this deck before studying!');
      return;
    }
    navigation.navigate('Study', { deckId });
  };

  const renderCardItem = ({ item }: { item: Flashcard }) => (
    <TouchableOpacity
      style={styles.cardItem}
      onPress={() => navigation.navigate('AddEditCard', { deckId, cardId: item.id })}
      onLongPress={() => handleDeleteCard(item)}
    >
      <View style={styles.cardContent}>
        <Text style={styles.cardFront} numberOfLines={2}>{item.front}</Text>
        <Text style={styles.cardBack} numberOfLines={2}>{item.back}</Text>
      </View>
      <View style={styles.cardStats}>
        <Text style={styles.statText}>✓ {item.correct}</Text>
        <Text style={styles.statText}>✗ {item.incorrect}</Text>
      </View>
    </TouchableOpacity>
  );

  if (!deck) {
    return (
      <View style={styles.container}>
        <Text>Deck not found</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <View style={[styles.header, { backgroundColor: deck.color }]}>
        <Text style={styles.deckName}>{deck.name}</Text>
        {deck.description ? (
          <Text style={styles.deckDescription}>{deck.description}</Text>
        ) : null}
        <View style={styles.statsRow}>
          <Text style={styles.statWhite}>{cards.length} cards</Text>
          <Text style={styles.statWhite}>{dueCount} due</Text>
        </View>
      </View>

      {cards.length === 0 ? (
        <View style={styles.emptyState}>
          <Text style={styles.emptyStateText}>No cards yet!</Text>
          <Text style={styles.emptyStateSubtext}>
            Add your first card using the + button below
          </Text>
        </View>
      ) : (
        <FlatList
          data={cards}
          renderItem={renderCardItem}
          keyExtractor={item => item.id}
          contentContainerStyle={styles.list}
        />
      )}

      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={[styles.button, styles.studyButton]}
          onPress={handleStudy}
        >
          <Text style={styles.buttonText}>Study Now</Text>
        </TouchableOpacity>
        
        <TouchableOpacity
          style={[styles.button, styles.addButton]}
          onPress={() => navigation.navigate('AddEditCard', { deckId })}
        >
          <Text style={styles.buttonText}>+ Add Card</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  header: {
    padding: 20,
    paddingTop: 16,
  },
  deckName: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  deckDescription: {
    fontSize: 16,
    color: '#fff',
    opacity: 0.9,
    marginBottom: 12,
  },
  statsRow: {
    flexDirection: 'row',
    gap: 20,
  },
  statWhite: {
    fontSize: 14,
    color: '#fff',
    fontWeight: '600',
  },
  list: {
    padding: 16,
  },
  cardItem: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardContent: {
    marginBottom: 12,
  },
  cardFront: {
    fontSize: 16,
    fontWeight: '600',
    color: '#1f2937',
    marginBottom: 8,
  },
  cardBack: {
    fontSize: 14,
    color: '#6b7280',
  },
  cardStats: {
    flexDirection: 'row',
    gap: 16,
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
    paddingTop: 12,
  },
  statText: {
    fontSize: 14,
    color: '#6b7280',
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 32,
  },
  emptyStateText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#9ca3af',
    marginBottom: 8,
  },
  emptyStateSubtext: {
    fontSize: 16,
    color: '#9ca3af',
    textAlign: 'center',
  },
  buttonContainer: {
    flexDirection: 'row',
    padding: 16,
    gap: 12,
    backgroundColor: '#fff',
    borderTopWidth: 1,
    borderTopColor: '#e5e7eb',
  },
  button: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  studyButton: {
    backgroundColor: '#10b981',
  },
  addButton: {
    backgroundColor: '#6366f1',
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default DeckDetailScreen;

