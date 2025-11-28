import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../theme/Colors';

export default function StatsCard({ label, value, icon }) {
  return (
    <View style={styles.card}>
      <Ionicons name={icon} size={24} color={Colors.primary} />
      <Text style={styles.value}>{value}</Text>
      <Text style={styles.label}>{label}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.inputBackground,
    width: '48%',
    borderRadius: 12,
    padding: 15,
    marginBottom: 12,
    alignItems: 'center',
  },
  value: { color: Colors.primary, fontSize: 20, fontWeight: 'bold', marginTop: 6 },
  label: { color: Colors.text, fontSize: 14, marginTop: 4 },
});
