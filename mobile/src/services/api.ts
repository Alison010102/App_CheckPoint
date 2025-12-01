import axios from 'axios';

// Replace with your machine's IP address if testing on a physical device
// For Android Emulator, use 'http://10.0.2.2:3333'
// For iOS Simulator, use 'http://localhost:3333'
export const api = axios.create({
  baseURL: 'http://192.168.1.7:3333', // Updated to your local IP
});

export interface Summary {
  completed: number;
  total: number;
  goalsPerDay: Record<string, {
    id: string;
    title: string;
    completedAt: string;
  }[]>;
}

export interface PendingGoal {
  id: string;
  title: string;
  desireWeeklyFrequency: number;
  completionCount: number;
}

export async function getSummary() {
  const response = await api.get<{ summary: Summary }>('/summary');
  return response.data.summary;
}

export async function getPendingGoals() {
  const response = await api.get<{ pendingGoals: PendingGoal[] }>('/pending-goals');
  return response.data.pendingGoals;
}

export async function createGoal(data: { title: string; desiredWeeKlyFrequency: number }) {
  await api.post('/goals', data);
}

export async function createCompletion(goalId: string) {
  await api.post('/completions', { goalId });
}
