import React from 'react';
import { View, TouchableOpacity, Text, StyleSheet } from 'react-native';

const options = [
  { label: 'Single', value: 1 },
  { label: 'Double', value: 2 },
  { label: 'Triple', value: 3 }
];

export default function MultiplierSelector({ selected, allowedMultipliers = [1, 2, 3], onSelect }) {
  return (
    <View style={styles.container}>
      {options.map((option) => {
        const enabled = allowedMultipliers.includes(option.value);
        return (
          <TouchableOpacity
            key={option.value}
            style={[
              styles.button,
              selected === option.value ? styles.selected : null,
              !enabled ? styles.disabled : null
            ]}
            onPress={() => enabled && onSelect(option.value)}
          >
            <Text style={[styles.label, !enabled ? styles.disabledLabel : null]}>{option.label}</Text>
          </TouchableOpacity>
        );
      })}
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
  disabled: { backgroundColor: '#334155' },
  label: { color: '#ffffff', fontWeight: '700' },
  disabledLabel: { color: '#94a3b8' }
});
