import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { StatusBar } from 'expo-status-bar';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { RootStackParamList } from './src/types';

// Screens
import TabNavigator from './src/navigation/TabNavigator';
import DeckDetailScreen from './src/screens/DeckDetailScreen';
import AddEditDeckScreen from './src/screens/AddEditDeckScreen';
import AddEditCardScreen from './src/screens/AddEditCardScreen';
import StudyScreen from './src/screens/StudyScreen';

const Stack = createStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <NavigationContainer>
        <StatusBar style="auto" />
        <Stack.Navigator
          screenOptions={{
            headerStyle: {
              backgroundColor: '#6366f1',
            },
            headerTintColor: '#fff',
            headerTitleStyle: {
              fontWeight: 'bold',
            },
          }}
        >
          <Stack.Screen 
            name="Tabs" 
            component={TabNavigator}
            options={{ headerShown: false }}
          />
          <Stack.Screen 
            name="DeckDetail" 
            component={DeckDetailScreen}
            options={{ title: 'Deck Details' }}
          />
          <Stack.Screen 
            name="AddEditDeck" 
            component={AddEditDeckScreen}
            options={({ route }) => ({
              title: route.params?.deckId ? 'Edit Deck' : 'New Deck',
            })}
          />
          <Stack.Screen 
            name="AddEditCard" 
            component={AddEditCardScreen}
            options={({ route }) => ({
              title: route.params?.cardId ? 'Edit Card' : 'New Card',
            })}
          />
          <Stack.Screen 
            name="Study" 
            component={StudyScreen}
            options={{ 
              title: 'Study Session',
              headerBackTitleVisible: false,
            }}
          />
        </Stack.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}

