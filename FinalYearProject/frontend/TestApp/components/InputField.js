import React from 'react';
import { View, TextInput, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../theme/Colors';

export default function InputField({ icon, placeholder, secureTextEntry, onChangeText,keyboardType}) {
  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={20} color={Colors.placeholder} style={styles.icon} />
      <TextInput
        placeholder={placeholder}
        placeholderTextColor={Colors.placeholder}
        secureTextEntry={secureTextEntry}
        style={styles.input}
        onChangeText={onChangeText}
        keyboardType={keyboardType}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    backgroundColor: Colors.inputBackground,
    borderRadius: 10,
    padding: 12,
    alignItems: 'center',
    marginVertical: 8,
  },
  icon: { marginRight: 10 },
  input: { color: Colors.text, flex: 1, fontSize: 16 },
});
