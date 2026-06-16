import type { teamRoleTeamPermissionsTableSqlite } from '../../db'
import { teamPermissionsRecords } from './team-permissions-records'
import { teamRolesRecords } from './team-roles-records'

export const teamRoleTeamPermissionsRecords: (typeof teamRoleTeamPermissionsTableSqlite.$inferInsert)[] =
  []

teamRolesRecords.forEach((teamRole) =>
  teamPermissionsRecords.forEach((teamPermission) => {
    if (teamRole.slug === 'team-owner')
      teamRoleTeamPermissionsRecords.push({
        teamRoleId: teamRole.id,
        teamPermissionId: teamPermission.id,
      })

    if (
      teamRole.slug === 'team-manager' &&
      teamPermission.slug !== 'team-settings-edit' &&
      teamPermission.slug !== 'team-delete'
    )
      teamRoleTeamPermissionsRecords.push({
        teamRoleId: teamRole.id,
        teamPermissionId: teamPermission.id,
      })

    if (
      teamRole.slug === 'contributor' &&
      (teamPermission.slug === 'task-add' ||
        teamPermission.slug === 'task-update' ||
        teamPermission.slug === 'task-remove' ||
        teamPermission.slug === 'team-reports-view')
    )
      teamRoleTeamPermissionsRecords.push({
        teamRoleId: teamRole.id,
        teamPermissionId: teamPermission.id,
      })

    if (
      teamRole.slug === 'observer' &&
      teamPermission.slug === 'team-reports-view'
    )
      teamRoleTeamPermissionsRecords.push({
        teamRoleId: teamRole.id,
        teamPermissionId: teamPermission.id,
      })
  })
)
