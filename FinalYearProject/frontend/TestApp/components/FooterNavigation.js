import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../theme/Colors';

export default function FooterNavigation({ navigation, active = 'Home' }) {
  const buttons = [
    { name: 'Home', icon: 'home-outline' },
    { name: 'Record', icon: 'document-text-outline' },
    { name: 'Progress', icon: 'stats-chart-outline' },
    { name: 'Leaderboard', icon: 'trophy-outline' },
    { name: 'Profile', icon: 'person-outline' },
  ];

  return (
    <View style={styles.footer}>
      {buttons.map((btn) => (
        <TouchableOpacity
          key={btn.name}
          style={styles.footerButton}
          onPress={() => navigation.navigate(btn.name)}
        >
          <Ionicons
            name={btn.icon}
            size={24}
            color={active === btn.name ? Colors.primary : Colors.placeholder}
          />
          <Text
            style={[
              styles.footerText,
              { color: active === btn.name ? Colors.primary : Colors.placeholder },
            ]}
          >
            {btn.name}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 10,
    backgroundColor: Colors.inputBackground,
  },
  footerButton: { alignItems: 'center' },
  footerText: { fontSize: 12, marginTop: 4 },
});
