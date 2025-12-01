import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, RefreshControl, Modal, SafeAreaView, Alert } from 'react-native';
import { colors } from '../constants/colors';
import { getSummary, getPendingGoals, createCompletion, Summary, PendingGoal } from '../services/api';
import { ProgressBar } from '../components/ProgressBar';
import { EmptyState } from '../components/EmptyState';
import { GoalCard } from '../components/GoalCard';
import { Plus } from 'lucide-react-native';
import { CreateGoalScreen } from './CreateGoalScreen';
import dayjs from 'dayjs';

export function SummaryScreen() {
  const [summary, setSummary] = useState<Summary | null>(null);
  const [pendingGoals, setPendingGoals] = useState<PendingGoal[]>([]);
  const [refreshing, setRefreshing] = useState(false);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const fetchData = useCallback(async () => {
    try {
      const [summaryData, pendingData] = await Promise.all([
        getSummary(),
        getPendingGoals(),
      ]);
      setSummary(summaryData);
      setPendingGoals(pendingData);
    } catch (error) {
      console.error(error);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchData();
    setRefreshing(false);
  };

  async function handleCompleteGoal(goalId: string) {
    try {
      await createCompletion(goalId);
      await fetchData();
    } catch (error: any) {
      if (error.response?.status === 500 || error.response?.data?.message?.includes('already completed')) {
        Alert.alert('Atenção', 'Você já concluiu essa meta o número de vezes desejado esta semana!');
      } else {
        Alert.alert('Erro', 'Falha ao registrar conclusão');
      }
      console.error(error);
    }
  }

  if (!summary) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Carregando...</Text>
      </View>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        <ScrollView 
          contentContainerStyle={styles.scrollContent}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          <View style={styles.header}>
            <View style={styles.logoContainer}>
               <Text style={styles.logoText}>CheckPoint</Text>
            </View>
            <Text style={styles.dateRange}>
              {dayjs().startOf('week').format('D MMM')} - {dayjs().endOf('week').format('D MMM')}
            </Text>
          </View>

          <ProgressBar completed={summary.completed} total={summary.total} />

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Registrar Conclusão</Text>
            {pendingGoals.map(goal => (
              <GoalCard
                key={goal.id}
                title={goal.title}
                isPending
                completionCount={goal.completionCount}
                frequency={goal.desireWeeklyFrequency}
                onPress={() => handleCompleteGoal(goal.id)}
              />
            ))}
          </View>

          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Histórico da Semana</Text>
            {summary.total === 0 ? (
              <EmptyState />
            ) : (
              Object.entries(summary.goalsPerDay || {}).map(([date, goals]) => (
                <View key={date} style={styles.dayContainer}>
                  <Text style={styles.dayTitle}>
                    {dayjs(date).format('dddd')} <Text style={styles.dayDate}>({dayjs(date).format('D MMM')})</Text>
                  </Text>
                  {goals.map(goal => (
                    <GoalCard
                      key={goal.id + goal.completedAt} // unique key
                      title={goal.title}
                      completedAt={dayjs(goal.completedAt).format('HH:mm')}
                    />
                  ))}
                </View>
              ))
            )}
          </View>
        </ScrollView>

        <TouchableOpacity 
          style={styles.fab} 
          onPress={() => setIsModalVisible(true)}
        >
          <Plus color={colors.white} size={24} />
          <Text style={styles.fabText}>Cadastrar Meta</Text>
        </TouchableOpacity>

        <Modal
          visible={isModalVisible}
          animationType="slide"
          presentationStyle="pageSheet"
        >
          <CreateGoalScreen 
            onClose={() => setIsModalVisible(false)} 
            onSuccess={onRefresh}
          />
        </Modal>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  scrollContent: {
    padding: 24,
    paddingBottom: 100,
  },
  header: {
    marginBottom: 24,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },
  logoText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },
  dateRange: {
    fontSize: 16,
    color: colors.text,
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 16,
  },
  dayContainer: {
    marginBottom: 24,
  },
  dayTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
    marginBottom: 12,
    textTransform: 'capitalize',
  },
  dayDate: {
    fontSize: 14,
    fontWeight: 'normal',
    color: colors.gray,
  },
  fab: {
    position: 'absolute',
    bottom: 80,
    right: 24,
    backgroundColor: colors.secondary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 30,
    elevation: 4,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  fabText: {
    color: colors.white,
    fontWeight: '600',
    marginLeft: 8,
  },
});
