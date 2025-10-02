import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { getAllDecks, getAllCards, getAllStudySessions } from '../services/storage';

const StatsScreen: React.FC = () => {
  const [stats, setStats] = useState({
    totalDecks: 0,
    totalCards: 0,
    totalStudySessions: 0,
    totalCardsStudied: 0,
    correctAnswers: 0,
    incorrectAnswers: 0,
    accuracy: 0,
  });

  const loadStats = async () => {
    const decks = await getAllDecks();
    const cards = await getAllCards();
    const sessions = await getAllStudySessions();
    
    const totalCardsStudied = sessions.reduce((sum, s) => sum + s.cardsStudied, 0);
    const correctAnswers = sessions.reduce((sum, s) => sum + s.correctAnswers, 0);
    const incorrectAnswers = sessions.reduce((sum, s) => sum + s.incorrectAnswers, 0);
    const total = correctAnswers + incorrectAnswers;
    const accuracy = total > 0 ? Math.round((correctAnswers / total) * 100) : 0;

    setStats({
      totalDecks: decks.length,
      totalCards: cards.length,
      totalStudySessions: sessions.length,
      totalCardsStudied,
      correctAnswers,
      incorrectAnswers,
      accuracy,
    });
  };

  useFocusEffect(
    useCallback(() => {
      loadStats();
    }, [])
  );

  return (
    <ScrollView style={styles.container}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Overview</Text>
        
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{stats.totalDecks}</Text>
          <Text style={styles.statLabel}>Total Decks</Text>
        </View>
        
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{stats.totalCards}</Text>
          <Text style={styles.statLabel}>Total Cards</Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Study Statistics</Text>
        
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{stats.totalStudySessions}</Text>
          <Text style={styles.statLabel}>Study Sessions</Text>
        </View>
        
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{stats.totalCardsStudied}</Text>
          <Text style={styles.statLabel}>Cards Studied</Text>
        </View>
        
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{stats.correctAnswers}</Text>
          <Text style={styles.statLabel}>Correct Answers</Text>
        </View>
        
        <View style={styles.statCard}>
          <Text style={styles.statValue}>{stats.incorrectAnswers}</Text>
          <Text style={styles.statLabel}>Incorrect Answers</Text>
        </View>
        
        <View style={[styles.statCard, styles.accuracyCard]}>
          <Text style={[styles.statValue, styles.accuracyValue]}>
            {stats.accuracy}%
          </Text>
          <Text style={styles.statLabel}>Overall Accuracy</Text>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f4f6',
  },
  section: {
    padding: 16,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1f2937',
    marginBottom: 16,
  },
  statCard: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 20,
    marginBottom: 12,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  statValue: {
    fontSize: 36,
    fontWeight: 'bold',
    color: '#6366f1',
    marginBottom: 4,
  },
  statLabel: {
    fontSize: 16,
    color: '#6b7280',
    fontWeight: '600',
  },
  accuracyCard: {
    backgroundColor: '#6366f1',
  },
  accuracyValue: {
    color: '#fff',
  },
});

export default StatsScreen;

