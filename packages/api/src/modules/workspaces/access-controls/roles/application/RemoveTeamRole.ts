import { RootId } from '../../../../primitives'
import {
  TeamRoleNotFoundError,
  type ITeamRoleRepository,
  type TeamRole,
} from '../domain'

export class RemoveTeamRole {
  private readonly _teamRoleRepository: ITeamRoleRepository

  constructor(teamRoleRepository: ITeamRoleRepository) {
    this._teamRoleRepository = teamRoleRepository
  }

  async handler(id: string): Promise<void> {
    const teamRoleToRemove: TeamRole | null =
      await this._teamRoleRepository.findOne(RootId.create(id))
    if (!teamRoleToRemove)
      throw new TeamRoleNotFoundError('TeamRole not found!')

    return await this._teamRoleRepository.remove(teamRoleToRemove.id)
  }
}
