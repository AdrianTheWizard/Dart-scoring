import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ScoreBoard({ game, gameState }) {
  if (!gameState) return null;

  return (
    <View style={styles.board}>
      {gameState.players.map((player, index) => (
        <View key={index} style={styles.row}>
          <View style={styles.rowHeader}>
            <Text style={styles.playerName}>{player.name}</Text>
            {player.finished ? <Text style={styles.finished}>Finished</Text> : null}
          </View>
          <Text style={styles.detail}>{player.score !== undefined ? `Score: ${player.score}` : ''}</Text>
          {player.currentTarget ? <Text style={styles.detail}>{`Target: ${player.currentTarget}`}</Text> : null}
          {game.getPlayerSummary ? (
            game.getPlayerSummary(player).map((line, idx) => (
              <Text key={idx} style={styles.detail}>{line}</Text>
            ))
          ) : null}
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  board: { borderRadius: 18, backgroundColor: '#111827', padding: 18 },
  row: { marginBottom: 16, borderBottomWidth: 1, borderBottomColor: '#1f2937', paddingBottom: 12 },
  rowHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  playerName: { color: '#ffffff', fontSize: 16, fontWeight: '700' },
  finished: { color: '#34d399', fontWeight: '700' },
  detail: { color: '#cbd5e1', marginTop: 4 }
});
