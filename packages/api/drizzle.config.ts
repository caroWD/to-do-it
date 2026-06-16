import { defineConfig } from 'drizzle-kit'
import { DB_FILE_NAME } from './src/config'

export default defineConfig({
  out: './drizzle',
  schema: './src/db/schemas/sqlite-schema.ts',
  dialect: 'sqlite',
  dbCredentials: {
    url: DB_FILE_NAME,
  },
})
