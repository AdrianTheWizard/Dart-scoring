import React, { useState, useEffect } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { calculateScore } from '../games/gameEngine';
import ScoreBoard from '../components/ScoreBoard';
import DartBoard from '../components/DartBoard';
import MultiplierSelector from '../components/MultiplierSelector';

export default function GameScreen({ navigation, route, gameConfig }) {
  const { mode, game, players } = route.params || gameConfig || {};
  const [gameState, setGameState] = useState(() => game.initGame(players));
  const [selectedNumber, setSelectedNumber] = useState(20);
  const [selectedMultiplier, setSelectedMultiplier] = useState(1);
  const [winnerName, setWinnerName] = useState(null);

  useEffect(() => {
    if (gameState && game.isGameOver(gameState)) {
      const winner = game.getWinner(gameState);
      setWinnerName(winner ? winner.name : 'Draw');
    }
  }, [gameState, game]);

  useEffect(() => {
    if (target?.allowedMultipliers && !target.allowedMultipliers.includes(selectedMultiplier)) {
      setSelectedMultiplier(target.allowedMultipliers[0] || 1);
    }
  }, [target, selectedMultiplier]);

  function onThrow() {
    if (!gameState) return;
    const next = game.applyThrow(gameState, { number: selectedNumber, multiplier: selectedMultiplier });
    setGameState(next);
  }

  const currentPlayer = gameState?.players?.[gameState.currentPlayer]?.name || 'Player';
  const target = game.getCurrentTarget ? game.getCurrentTarget(gameState) : null;
  const currentRoundLabel = game.getRoundLabel ? game.getRoundLabel(gameState) : null;

  return (
    <View style={styles.container}>
      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.modeTitle}>{game.name}</Text>
        {currentRoundLabel ? <Text style={styles.subtext}>{currentRoundLabel}</Text> : null}
        <Text style={styles.playerLabel}>Current player: {currentPlayer}</Text>
        {target ? <Text style={styles.subtext}>{target.type === 'multi' ? 'Multiple Targets' : target.label}</Text> : null}
        <ScoreBoard game={game} gameState={gameState} />
        <View style={styles.throwControls}>
          <Text style={styles.sectionTitle}>Select throw</Text>
          <DartBoard selectedNumber={selectedNumber} onSelect={setSelectedNumber} target={target} />
          <MultiplierSelector selected={selectedMultiplier} allowedMultipliers={target?.allowedMultipliers} onSelect={setSelectedMultiplier} />
          <TouchableOpacity style={styles.throwButton} onPress={onThrow}>
            <Text style={styles.throwButtonText}>Throw {calculateScore(selectedNumber, selectedMultiplier)} pts</Text>
          </TouchableOpacity>
        </View>
        {winnerName ? (
          <View style={styles.winnerBox}>
            <Text style={styles.winnerTitle}>Game over</Text>
            <Text style={styles.winnerName}>{winnerName}</Text>
          </View>
        ) : null}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#020617' },
  content: { padding: 20, paddingBottom: 40 },
  modeTitle: { color: '#ffffff', fontSize: 28, fontWeight: 'bold', marginBottom: 4 },
  subtext: { color: '#94a3b8', marginBottom: 12 },
  playerLabel: { color: '#e2e8f0', fontWeight: '600', marginBottom: 18 },
  throwControls: { marginTop: 16 },
  sectionTitle: { color: '#ffffff', fontSize: 18, marginBottom: 12 },
  throwButton: { marginTop: 18, padding: 18, borderRadius: 14, backgroundColor: '#2563eb' },
  throwButtonText: { color: '#ffffff', textAlign: 'center', fontWeight: '700' },
  winnerBox: { marginTop: 24, padding: 18, borderRadius: 14, backgroundColor: '#1d293c' },
  winnerTitle: { color: '#60a5fa', fontWeight: '700', marginBottom: 4 },
  winnerName: { color: '#ffffff', fontSize: 20 }
});
