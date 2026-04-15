import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const numbers = [20, 1, 18, 4, 13, 6, 10, 15, 2, 17, 3, 19, 7, 16, 8, 11, 14, 9, 12, 5];

export default function DartBoard({ selectedNumber, onSelect, target }) {
  const isHighlighted = (num) => {
    if (!target) return false;
    if (target.type === 'multi') {
      return target.targets.some((t) => t.number === num);
    }
    if (target.type === 'any') {
      return true;
    }
    return target.number === num;
  };

  const highlightStyle = (num) => {
    if (!isHighlighted(num)) return null;
    return { backgroundColor: '#166534' };
  };

  return (
    <View style={styles.board}>
      {numbers.map((number) => (
        <TouchableOpacity
          key={number}
          style={[
            styles.numberButton,
            selectedNumber === number ? styles.selected : null,
            highlightStyle(number)
          ]}
          onPress={() => onSelect(number)}
        >
          <Text style={styles.numberText}>{number}</Text>
        </TouchableOpacity>
      ))}

      <TouchableOpacity
        onPress={() => onSelect(25)}
        style={[
          styles.numberButton,
          styles.bullButton,
          selectedNumber === 25 ? styles.selected : null,
          highlightStyle(25)
        ]}
      >
        <Text style={styles.numberText}>BULL</Text>
      </TouchableOpacity>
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
  bullButton: { backgroundColor: '#7c2d12' },
  selected: { borderColor: '#2563eb', borderWidth: 2 },
  numberText: { color: '#ffffff', fontWeight: '700' }
});
