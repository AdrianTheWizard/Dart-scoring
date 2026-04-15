import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const numbers = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 25];

export default function DartBoard({ selectedNumber, onSelect }) {
  return (
    <View style={styles.board}>
      {numbers.map((number) => (
        <TouchableOpacity
          key={number}
          style={[
            styles.numberButton,
            selectedNumber === number ? styles.selected : null,
            number === 25 ? styles.bullButton : null
          ]}
          onPress={() => onSelect(number)}
        >
          <Text style={styles.numberText}>{number === 25 ? 'Bull' : number}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  board: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between' },
  numberButton: {
    width: '30%',
    marginBottom: 12,
    padding: 14,
    backgroundColor: '#1e293b',
    borderRadius: 14,
    alignItems: 'center'
  },
  bullButton: { backgroundColor: '#334155' },
  selected: { borderColor: '#2563eb', borderWidth: 2 },
  numberText: { color: '#ffffff', fontWeight: '700' }
});
