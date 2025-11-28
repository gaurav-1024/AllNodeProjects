import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Colors from '../theme/Colors';

export default function TopStudentsCard({ students }) {
  return (
    <View style={styles.container}>
      {students.map((student) => (
        <View key={student.rank} style={styles.row}>
          <Text style={styles.name}>{student.rank}. {student.name}</Text>
          <Text style={styles.rank}>Rank: {student.rank}</Text>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.inputBackground,
    padding: 20,
    borderRadius: 12,
    marginBottom: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 0.5,
    borderBottomColor: Colors.placeholder,
  },
  name: { color: Colors.text, fontSize: 16 },
  rank: { color: Colors.text, fontSize: 16, fontWeight: '600' },
});
