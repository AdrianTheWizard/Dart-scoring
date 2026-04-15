import React from 'react';
import { TouchableOpacity, Text, StyleSheet, View } from 'react-native';

const labels = {
  standard301: '301',
  standard501: '501',
  standard701: '701',
  standard1001: '1001',
  cricket: 'Cricket',
  cutThroatCricket: 'Cut-Throat Cricket',
  aroundClock: 'Around The Clock',
  bermudaTriangle: 'Bermuda Triangle',
  shanghai: 'Shanghai',
  halveIt: 'Halve-It'
};

export default function GameSelector({ mode, game, onSelect }) {
  const gameName = game && typeof game.name === 'string' ? game.name : null;
  const title = labels[mode] ?? gameName ?? 'Unknown Game';
  const subtitle = gameName ?? 'Select this mode';

  return (
    <TouchableOpacity style={styles.button} onPress={onSelect}>
      <View>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    padding: 18,
    borderRadius: 16,
    backgroundColor: '#111827',
    borderWidth: 1,
    borderColor: '#334155',
    marginBottom: 12
  },
  title: { color: '#ffffff', fontSize: 18, fontWeight: '700' },
  subtitle: { color: '#94a3b8', marginTop: 4 }
});
