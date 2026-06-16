import { createClient } from '@libsql/client'
import { drizzle } from 'drizzle-orm/libsql'
import {
  DB_FILE_NAME,
  permissionsRecords,
  rolePermissionsRecords,
  rolesRecords,
  teamPermissionsRecords,
  teamRolesRecords,
  teamRoleTeamPermissionsRecords,
} from '.'
import {
  permissionsTableSqlite,
  rolePermissionsTableSqlite,
  rolesTableSqlite,
  teamPermissionsTableSqlite,
  teamRolesTableSqlite,
  teamRoleTeamPermissionsTableSqlite,
  usersTableSqlite,
} from '../db'
import { usersAdminRecords } from './db-records/users-admin-records'

const client = createClient({ url: DB_FILE_NAME })
const db = drizzle({ client })

const main = async (): Promise<void> => {
  await db.insert(teamPermissionsTableSqlite).values(teamPermissionsRecords)

  await db.insert(teamRolesTableSqlite).values(teamRolesRecords)

  await db
    .insert(teamRoleTeamPermissionsTableSqlite)
    .values(teamRoleTeamPermissionsRecords)

  await db.insert(permissionsTableSqlite).values(permissionsRecords)

  await db.insert(rolesTableSqlite).values(rolesRecords)

  await db.insert(rolePermissionsTableSqlite).values(rolePermissionsRecords)

  await db.insert(usersTableSqlite).values(usersAdminRecords)
}

main()
