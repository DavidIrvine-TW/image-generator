import { Pool } from 'pg'
import dotenv from 'dotenv'

dotenv.config()

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
})

export const connectDB = async () => {
  try {
    await pool.connect()
    console.log('PostgreSQL connected')
  } catch (error) {
    console.error('Database connection error:', error)
    process.exit(1)
  }
}
