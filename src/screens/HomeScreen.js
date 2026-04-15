import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import GameSelector from '../components/GameSelector';
import { GameFactory } from '../games/gameFactory';

const gameModes = [
  'standard301',
  'standard501',
  'standard701',
  'standard1001',
  'cricket',
  'cutThroatCricket',
  'aroundClock',
  'bermudaTriangle',
  'shanghai',
  'halveIt'
];

export default function HomeScreen({ navigation }) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Dart Scoreboard Pro</Text>
      <Text style={styles.subtitle}>Choose a game mode to begin</Text>
      <View style={styles.selectorWrapper}>
        {gameModes.map((mode) => {
          const game = GameFactory.getGame(mode) || { name: mode };
          return (
            <GameSelector
              key={mode}
              mode={mode}
              game={game}
              onSelect={() => navigation.navigate('Setup', { mode })}
            />
          );
        })}
      </View>
      <TouchableOpacity style={styles.footerButton} onPress={() => navigation.navigate('Setup', { mode: 'aroundClock' })}>
        <Text style={styles.footerText}>Quick start Around The Clock</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617' },
  content: { padding: 20, paddingBottom: 40 },
  title: { color: '#ffffff', fontSize: 32, fontWeight: 'bold', marginBottom: 8 },
  subtitle: { color: '#94a3b8', fontSize: 16, marginBottom: 20 },
  selectorWrapper: { marginBottom: 12 },
  footerButton: { padding: 16, backgroundColor: '#1d4ed8', borderRadius: 12, marginTop: 24 },
  footerText: { color: '#ffffff', textAlign: 'center', fontWeight: '600' }
});
