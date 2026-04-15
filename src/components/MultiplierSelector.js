import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

const options = [
  { label: 'Single', value: 1 },
  { label: 'Double', value: 2 },
  { label: 'Triple', value: 3 }
];

export default function MultiplierSelector({ selected, onSelect }) {
  return (
    <View style={styles.container}>
      {options.map((option) => (
        <TouchableOpacity
          key={option.value}
          style={[styles.button, selected === option.value ? styles.selected : null]}
          onPress={() => onSelect(option.value)}
        >
          <Text style={styles.label}>{option.label}</Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flexDirection: 'row', justifyContent: 'space-between' },
  button: {
    flex: 1,
    marginHorizontal: 4,
    padding: 14,
    borderRadius: 14,
    backgroundColor: '#1e293b',
    alignItems: 'center'
  },
  selected: { backgroundColor: '#2563eb' },
  label: { color: '#ffffff', fontWeight: '700' }
});
