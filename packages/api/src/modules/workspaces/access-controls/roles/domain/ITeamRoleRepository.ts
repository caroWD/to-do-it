import type { IBaseRepository, RootId } from '../../../../primitives'
import type { TeamPermission } from '../../permissions'
import type { TeamRole } from './models'

export interface ITeamRoleRepository extends IBaseRepository<TeamRole> {
  addTeamPermissionToTeamRole(
    teamRoleId: RootId,
    teamPermissionId: RootId
  ): Promise<void>

  removeTeamPermissionToTeamRole(
    teamRoleId: RootId,
    teamPermissionId: RootId
  ): Promise<void>

  findTeamPermissionsForTeamRole(teamRoleId: RootId): Promise<TeamPermission[]>

  ensureTeamRoleHasThisTeamPermission(
    teamRoleId: RootId,
    teamPermissionId: RootId
  ): Promise<boolean>
}
