import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { colors } from '../constants/colors';

interface ProgressBarProps {
  completed: number;
  total: number;
}

export function ProgressBar({ completed, total }: ProgressBarProps) {
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.label}>Progresso Semanal</Text>
        <Text style={styles.percentage}>{percentage}%</Text>
      </View>

      <View style={styles.track}>
        <LinearGradient
          colors={['#16697A', '#489FB5']}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={[StyleSheet.absoluteFill, { width: `${percentage}%`, borderRadius: 4 }]}
        />
      </View>

      <Text style={styles.subtext}>
        Você completou <Text style={styles.highlight}>{completed}</Text> de <Text style={styles.highlight}>{total}</Text> metas esta semana.
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginBottom: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  percentage: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.secondary,
  },
  track: {
    height: 8,
    backgroundColor: colors.gray,
    borderRadius: 4,
    overflow: 'hidden',
    marginBottom: 8,
  },
  subtext: {
    fontSize: 14,
    color: colors.text,
  },
  highlight: {
    fontWeight: 'bold',
    color: colors.text,
  },
});
