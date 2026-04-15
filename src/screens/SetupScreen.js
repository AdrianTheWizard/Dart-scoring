import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, FlatList } from 'react-native';
import { GameFactory } from '../games/gameFactory';

export default function SetupScreen({ navigation, route, setGameConfig }) {
  const { mode } = route.params;
  const game = GameFactory.getGame(mode);
  const [players, setPlayers] = useState(['Player 1']);

  function updatePlayerName(index, name) {
    const next = [...players];
    next[index] = name;
    setPlayers(next);
  }

  function addPlayer() {
    setPlayers([...players, `Player ${players.length + 1}`]);
  }

  function startGame() {
    const validPlayers = players.map((name) => name.trim() || 'Player').filter(Boolean);
    const config = { mode, game, players: validPlayers };
    setGameConfig(config);
    navigation.navigate('Game', config);
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{game.name}</Text>
      <Text style={styles.subtitle}>Add player names and start the game.</Text>
      <FlatList
        data={players}
        keyExtractor={(_, index) => `${index}`}
        renderItem={({ item, index }) => (
          <View style={styles.playerRow}>
            <Text style={styles.playerLabel}>Player {index + 1}</Text>
            <TextInput
              value={item}
              onChangeText={(value) => updatePlayerName(index, value)}
              placeholder="Player name"
              placeholderTextColor="#64748b"
              style={styles.playerInput}
            />
          </View>
        )}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
      />
      <TouchableOpacity style={styles.addButton} onPress={addPlayer}>
        <Text style={styles.addButtonText}>Add Player</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.startButton} onPress={startGame}>
        <Text style={styles.startButtonText}>Start Game</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617', padding: 20 },
  title: { color: '#ffffff', fontSize: 28, fontWeight: 'bold' },
  subtitle: { color: '#94a3b8', marginTop: 8, marginBottom: 20 },
  playerRow: { borderRadius: 14, backgroundColor: '#111827', padding: 14 },
  playerLabel: { color: '#cbd5e1', marginBottom: 8, fontWeight: '600' },
  playerInput: {
    borderWidth: 1,
    borderColor: '#334155',
    borderRadius: 10,
    color: '#ffffff',
    padding: 12,
    backgroundColor: '#0f172a'
  },
  addButton: { marginTop: 18, padding: 16, borderRadius: 14, backgroundColor: '#1e293b' },
  addButtonText: { color: '#ffffff', textAlign: 'center' },
  startButton: { marginTop: 20, padding: 18, borderRadius: 14, backgroundColor: '#2563eb' },
  startButtonText: { color: '#ffffff', textAlign: 'center', fontWeight: '700' }
});
