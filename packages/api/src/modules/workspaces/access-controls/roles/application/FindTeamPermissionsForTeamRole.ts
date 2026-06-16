import { RootId } from '../../../../primitives'
import { TeamPermissionDto, type TeamPermission } from '../../permissions'
import type { ITeamRoleRepository } from '../domain'

export class FindTeamPermissionsForTeamRole {
  private readonly _teamRoleRepository: ITeamRoleRepository

  constructor(teamRoleRepository: ITeamRoleRepository) {
    this._teamRoleRepository = teamRoleRepository
  }

  async handler(teamRoleId: string): Promise<TeamPermissionDto[]> {
    const teamPermissions: TeamPermission[] =
      await this._teamRoleRepository.findTeamPermissionsForTeamRole(
        RootId.create(teamRoleId)
      )

    return !teamPermissions.length
      ? []
      : teamPermissions.map(
          (teamPermission) =>
            new TeamPermissionDto(
              teamPermission.id.value,
              teamPermission.name.value,
              teamPermission.description.value,
              teamPermission.state.value === 'ACTIVE',
              teamPermission.createdAt.value.toJSON(),
              teamPermission.updatedAt.value.toJSON(),
              teamPermission.deletedAt.value?.toJSON() || null
            )
        )
  }
}
