import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Colors from '../theme/Colors';

export default function UpcomingTestCard({ title }) {
  return (
    <View style={styles.card}>
      <Text style={styles.text}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.inputBackground,
    padding: 15,
    borderRadius: 12,
    marginRight: 12,
  },
  text: { color: Colors.text },
});
