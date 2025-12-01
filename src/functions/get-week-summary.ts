import { and, gte, lte, sql, eq } from 'drizzle-orm'
import { db } from '../db'
import { goalCompletions, goals } from '../db/schema'
import dayjs from 'dayjs'

export async function getWeekSummary() {
  try {
    const firstDayOfWeek = dayjs().startOf('week').toDate()
    const lastDayOfWeek = dayjs().endOf('week').toDate()

    // Pegar total de metas
    const totalResult = await db
      .select({
        total: sql<number>`COALESCE(SUM(${goals.desiredWeeKlyFrequency}), 0)`,
      })
      .from(goals)
      .where(lte(goals.createdAt, lastDayOfWeek))

    // Pegar completions da semana
    const completionsResult = await db
      .select({
        id: goalCompletions.id,
        title: goals.title,
        completedAt: goalCompletions.createdAt,
        completedDate: sql<string>`date(${goalCompletions.createdAt} / 1000, 'unixepoch')`,
      })
      .from(goalCompletions)
      .innerJoin(goals, eq(goals.id, goalCompletions.goalId))
      .where(
        and(
          gte(goalCompletions.createdAt, firstDayOfWeek),
          lte(goalCompletions.createdAt, lastDayOfWeek)
        )
      )

    // Agrupar por dia
    const goalsPerDay: Record<string, any[]> = {}
    for (const completion of completionsResult) {
      const dateKey = completion.completedDate
      if (!goalsPerDay[dateKey]) {
        goalsPerDay[dateKey] = []
      }
      goalsPerDay[dateKey].push({
        id: completion.id,
        title: completion.title,
        completedAt: completion.completedAt instanceof Date 
          ? completion.completedAt.toISOString()
          : new Date(Number(completion.completedAt)).toISOString(),
      })
    }

    return {
      summary: {
        completed: completionsResult.length,
        total: Number(totalResult[0]?.total || 0),
        goalsPerDay,
      },
    }
  } catch (error) {
    console.error('Error in getWeekSummary:', error)
    return {
      summary: {
        completed: 0,
        total: 0,
        goalsPerDay: {},
      },
    }
  }
}
