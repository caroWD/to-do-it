import {
  PermissionShared,
  RoleShared,
  TeamPermissionShared,
  TeamRoleShared,
  TeamShared,
  UserShared,
} from '../modules'
import {
  permissionSqliteRepository,
  roleSqliteRepository,
  teamPermissionSqliteRepository,
  teamRoleSqliteRepository,
  teamSqliteRepository,
  userSqliteRepository,
} from './repositories/sqlite'

export const serviceContainer = {
  auth: {
    user: new UserShared(userSqliteRepository, roleSqliteRepository),
    accessControl: {
      permission: new PermissionShared(permissionSqliteRepository),
      role: new RoleShared(roleSqliteRepository, permissionSqliteRepository),
    },
  },
  workspace: {
    team: new TeamShared(
      teamSqliteRepository,
      userSqliteRepository,
      teamRoleSqliteRepository,
      roleSqliteRepository
    ),
    accessControl: {
      permission: new TeamPermissionShared(teamPermissionSqliteRepository),
      role: new TeamRoleShared(
        teamRoleSqliteRepository,
        teamPermissionSqliteRepository
      ),
    },
  },
}
