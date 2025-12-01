import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import { colors } from '../constants/colors';
import { createGoal } from '../services/api';
import { X } from 'lucide-react-native';

interface CreateGoalScreenProps {
  onClose: () => void;
  onSuccess: () => void;
}

export function CreateGoalScreen({ onClose, onSuccess }: CreateGoalScreenProps) {
  const [title, setTitle] = useState('');
  const [frequency, setFrequency] = useState(1);
  const [loading, setLoading] = useState(false);

  async function handleCreate() {
    if (!title) {
      Alert.alert('Erro', 'Por favor, insira um título para a meta');
      return;
    }

    try {
      setLoading(true);
      await createGoal({ title, desiredWeeKlyFrequency: frequency });
      onSuccess();
      onClose();
    } catch (error) {
      Alert.alert('Erro', 'Falha ao criar meta');
    } finally {
      setLoading(false);
    }
  }

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Cadastrar Meta</Text>
        <TouchableOpacity onPress={onClose}>
          <X size={24} color={colors.gray} />
        </TouchableOpacity>
      </View>

      <View style={styles.form}>
        <View style={styles.inputGroup}>
          <Text style={styles.label}>Qual é a atividade?</Text>
          <TextInput
            style={styles.input}
            placeholder="Exercitar, meditar, etc..."
            placeholderTextColor={colors.gray}
            value={title}
            onChangeText={setTitle}
            autoFocus
          />
        </View>

        <View style={styles.inputGroup}>
          <Text style={styles.label}>Quantas vezes na semana?</Text>
          <View style={styles.frequencyContainer}>
            {[1, 2, 3, 4, 5, 6, 7].map((num) => (
              <TouchableOpacity
                key={num}
                style={[
                  styles.frequencyButton,
                  frequency === num && styles.frequencyButtonActive,
                ]}
                onPress={() => setFrequency(num)}
              >
                <Text
                  style={[
                    styles.frequencyText,
                    frequency === num && styles.frequencyTextActive,
                  ]}
                >
                  {num}x
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      </View>

      <View style={styles.footer}>
        <TouchableOpacity style={styles.closeButton} onPress={onClose}>
          <Text style={styles.closeButtonText}>Fechar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.saveButton} onPress={handleCreate} disabled={loading}>
          {loading ? (
            <ActivityIndicator color={colors.white} />
          ) : (
            <Text style={styles.saveButtonText}>Salvar</Text>
          )}
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 24,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: colors.text,
  },
  description: {
    fontSize: 16,
    color: colors.text,
    marginBottom: 32,
  },
  form: {
    gap: 24,
  },
  inputGroup: {
    gap: 12,
  },
  label: {
    fontSize: 16,
    fontWeight: '600',
    color: colors.text,
  },
  input: {
    backgroundColor: colors.white,
    padding: 16,
    borderRadius: 8,
    fontSize: 16,
    borderWidth: 1,
    borderColor: colors.gray,
  },
  frequencyContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  frequencyButton: {
    paddingVertical: 8,
    paddingHorizontal: 16,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: colors.gray,
    backgroundColor: colors.white,
  },
  frequencyButtonActive: {
    backgroundColor: colors.secondary,
    borderColor: colors.secondary,
  },
  frequencyText: {
    color: colors.text,
  },
  frequencyTextActive: {
    color: colors.white,
    fontWeight: 'bold',
  },
  footer: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 'auto',
  },
  closeButton: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    backgroundColor: colors.gray,
    alignItems: 'center',
  },
  closeButtonText: {
    color: colors.text,
    fontWeight: '600',
  },
  saveButton: {
    flex: 1,
    padding: 16,
    borderRadius: 8,
    backgroundColor: colors.primary,
    alignItems: 'center',
  },
  saveButtonText: {
    color: colors.white,
    fontWeight: '600',
  },
});
