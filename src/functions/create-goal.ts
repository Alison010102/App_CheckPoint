import { db } from '../db'
import { goals } from '../db/schema'

interface CreateGoalRequest {
  title: string
  desiredWeeKlyFrequency: number
}

export async function createGoal({
  title,
  desiredWeeKlyFrequency,
}: CreateGoalRequest) {
  const result = await db
    .insert(goals)
    .values({
      title,
      desiredWeeKlyFrequency,
    })
    .returning()

  const goal = result[0]

  return {
    goal,
  }
}
