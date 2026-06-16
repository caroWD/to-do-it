import { RootId } from '../../../../primitives'
import {
  TeamRoleDto,
  TeamRoleNotFoundError,
  type ITeamRoleRepository,
  type TeamRole,
} from '../domain'

export class FindOneTeamRole {
  private readonly _teamRoleRepository: ITeamRoleRepository

  constructor(teamRoleRepository: ITeamRoleRepository) {
    this._teamRoleRepository = teamRoleRepository
  }

  async handler(id: string): Promise<TeamRoleDto> {
    const teamRole: TeamRole | null = await this._teamRoleRepository.findOne(
      RootId.create(id)
    )
    if (!teamRole) throw new TeamRoleNotFoundError('TeamRole not found!')

    return new TeamRoleDto(
      teamRole.id.value,
      teamRole.name.value,
      teamRole.description.value,
      teamRole.state.value === 'ACTIVE',
      teamRole.createdAt.value.toJSON(),
      teamRole.updatedAt.value.toJSON(),
      teamRole.deletedAt.value?.toJSON() || null
    )
  }
}
