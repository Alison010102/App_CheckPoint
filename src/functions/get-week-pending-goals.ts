import dayjs from 'dayjs'
import { db } from '../db'
import { goalCompletions, goals } from '../db/schema'
import { and, lte, sql, gte } from 'drizzle-orm'

export async function getWeekPendingGoals() {
  const firstDayOfWeek = dayjs().startOf('week').toDate()
  const lastDayOfWeek = dayjs().endOf('week').toDate()

  const result = await db
    .select({
      id: goals.id,
      title: goals.title,
      desireWeeklyFrequency: goals.desiredWeeKlyFrequency,
      completionCount: sql<number>`
        COALESCE(
          (SELECT COUNT(*) FROM ${goalCompletions} 
           WHERE ${goalCompletions.goalId} = ${goals.id}
           AND ${goalCompletions.createdAt} >= ${firstDayOfWeek.getTime()}
           AND ${goalCompletions.createdAt} <= ${lastDayOfWeek.getTime()}),
          0
        )
      `,
    })
    .from(goals)
    .where(lte(goals.createdAt, lastDayOfWeek))

  return { pendingGoals: result }
}
