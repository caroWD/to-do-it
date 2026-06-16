import { TeamRoleDto, type ITeamRoleRepository, type TeamRole } from '../domain'

export class FindAllTeamRole {
  private readonly _teamRoleRepository: ITeamRoleRepository

  constructor(teamRoleRepository: ITeamRoleRepository) {
    this._teamRoleRepository = teamRoleRepository
  }

  async handler(): Promise<TeamRoleDto[]> {
    const teamRoles: TeamRole[] = await this._teamRoleRepository.findAll()

    return !teamRoles.length
      ? []
      : teamRoles.map(
          (teamRole) =>
            new TeamRoleDto(
              teamRole.id.value,
              teamRole.name.value,
              teamRole.description.value,
              teamRole.state.value === 'ACTIVE',
              teamRole.createdAt.value.toJSON(),
              teamRole.updatedAt.value.toJSON(),
              teamRole.deletedAt.value?.toJSON() || null
            )
        )
  }
}
