import { drizzle } from 'drizzle-orm/better-sqlite3'
import Database from 'better-sqlite3'
import * as schema from './schema'
import { env } from '../env'

const sqlite = new Database(env.DATABASE_URL.replace('file:', ''))
export const db = drizzle(sqlite, { schema, logger: true })
export const client = sqlite
