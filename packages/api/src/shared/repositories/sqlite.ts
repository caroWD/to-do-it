import { createClient } from '@libsql/client'
import { drizzle } from 'drizzle-orm/libsql'
import { DB_FILE_NAME } from '../../config'
import { DrizzleSqlitePermissionRepository } from '../../modules/auths/access-controls/permissions/infrastructure/repositories'
import { DrizzleSqliteRoleRepository } from '../../modules/auths/access-controls/roles/infrastructure/repositories'
import { DrizzleSqliteTeamPermissionRepository } from '../../modules/workspaces/access-controls/permissions/infrastructure/repositories'
import { DrizzleSqliteTeamRoleRepository } from '../../modules/workspaces/access-controls/roles/infrastructure/repositories'
import { DrizzleSqliteTeamRepository } from '../../modules/workspaces/teams/infrastructure/repositories'
import { DrizzleSqliteUserRepository } from '../../modules/auths/users/infrastructure/repositories'

const client = createClient({ url: DB_FILE_NAME })
const sqlite = drizzle({ client })

export const permissionSqliteRepository = new DrizzleSqlitePermissionRepository(
  sqlite
)
export const roleSqliteRepository = new DrizzleSqliteRoleRepository(sqlite)
export const userSqliteRepository = new DrizzleSqliteUserRepository(sqlite)

export const teamPermissionSqliteRepository =
  new DrizzleSqliteTeamPermissionRepository(sqlite)
export const teamRoleSqliteRepository = new DrizzleSqliteTeamRoleRepository(
  sqlite
)
export const teamSqliteRepository = new DrizzleSqliteTeamRepository(sqlite)
