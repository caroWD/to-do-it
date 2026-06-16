import type { rolePermissionsTableSqlite } from '../../db'
import { permissionsRecords } from './permissions-records'
import { rolesRecords } from './roles-records'

export const rolePermissionsRecords: (typeof rolePermissionsTableSqlite.$inferInsert)[] =
  []

rolesRecords.forEach((role) =>
  permissionsRecords.forEach((permission) => {
    if (role.slug === 'super-admin')
      rolePermissionsRecords.push({
        roleId: role.id,
        permissionId: permission.id,
      })

    if (
      role.slug === 'technical-support' &&
      permission.slug !== 'system-config-view' &&
      permission.slug !== 'system-config-manage' &&
      permission.slug !== 'users-manage'
    )
      rolePermissionsRecords.push({
        roleId: role.id,
        permissionId: permission.id,
      })

    if (
      role.slug === 'premium-user' &&
      (permission.slug === 'teams-view' ||
        permission.slug === 'reports-global-view')
    )
      rolePermissionsRecords.push({
        roleId: role.id,
        permissionId: permission.id,
      })

    if (role.slug === 'standard-user' && permission.slug === 'teams-view')
      rolePermissionsRecords.push({
        roleId: role.id,
        permissionId: permission.id,
      })

    if (role.slug === 'guest-user' && permission.slug === 'reports-global-view')
      rolePermissionsRecords.push({
        roleId: role.id,
        permissionId: permission.id,
      })
  })
)
