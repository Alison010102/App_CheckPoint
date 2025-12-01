import React from 'react';
import { View, Text, StyleSheet, Image } from 'react-native';
import { colors } from '../constants/colors';
import { Rocket } from 'lucide-react-native';

export function EmptyState() {
  return (
    <View style={styles.container}>
      <Rocket size={48} color={colors.tertiary} />
      <Text style={styles.text}>Você ainda não cadastrou nenhuma meta.</Text>
      <Text style={styles.subtext}>Comece criando uma nova meta para acompanhar seu progresso!</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 32,
    marginTop: 32,
  },
  text: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginTop: 16,
    textAlign: 'center',
  },
  subtext: {
    fontSize: 14,
    color: colors.gray,
    marginTop: 8,
    textAlign: 'center',
  },
});
