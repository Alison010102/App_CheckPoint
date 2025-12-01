import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors } from '../constants/colors';
import { CheckCircle, Plus } from 'lucide-react-native';

interface GoalCardProps {
  title: string;
  completedAt?: string; // If present, it's a completion
  onPress?: () => void;
  isPending?: boolean; // If true, it's a button to complete a goal
  completionCount?: number;
  frequency?: number;
}

export function GoalCard({ title, completedAt, onPress, isPending, completionCount, frequency }: GoalCardProps) {
  if (isPending) {
    const isCompleted = completionCount! >= frequency!;
    return (
      <TouchableOpacity 
        style={[styles.container, isCompleted && styles.disabled]} 
        onPress={onPress}
        disabled={isCompleted}
      >
        <View style={styles.row}>
          <Plus size={20} color={isCompleted ? colors.gray : colors.text} />
          <Text style={[styles.title, isCompleted && styles.completedText]}>{title}</Text>
        </View>
        <Text style={styles.frequency}>{completionCount}/{frequency}</Text>
      </TouchableOpacity>
    );
  }

  // Completion view
  return (
    <View style={styles.completionContainer}>
      <CheckCircle size={16} color={colors.secondary} />
      <Text style={styles.completionText}>
        Você completou <Text style={styles.highlight}>"{title}"</Text> às <Text style={styles.highlight}>{completedAt}</Text>
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 8,
    marginBottom: 8,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: colors.gray,
  },
  disabled: {
    opacity: 0.6,
    backgroundColor: '#f0f0f0',
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  title: {
    fontSize: 16,
    color: colors.text,
    fontWeight: '500',
  },
  completedText: {
    textDecorationLine: 'line-through',
    color: colors.gray,
  },
  frequency: {
    fontSize: 14,
    color: colors.gray,
  },
  completionContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  completionText: {
    fontSize: 14,
    color: colors.text,
  },
  highlight: {
    fontWeight: '600',
    color: colors.text,
  },
});
