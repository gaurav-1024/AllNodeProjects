import React from 'react';
import { TouchableOpacity, Text, View, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../theme/Colors';

export default function RecordItem({ item, onPress, isCompleted }) {
  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View>
        <Text style={styles.title}>{item.name}</Text>
        {item.duration && <Text style={styles.duration}>{item.duration}s</Text>}
      </View>
      {isCompleted ? (
        <Ionicons name="checkmark-circle" size={28} color="green" />
      ) : (
        <Ionicons name="videocam-outline" size={28} color={Colors.primary} />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.inputBackground,
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: { color: Colors.text, fontSize: 16, fontWeight: '600' },
  duration: { color: Colors.placeholder, fontSize: 14 },
});
