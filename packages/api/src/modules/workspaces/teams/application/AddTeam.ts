import { getTemporalNow } from '../../../../helpers'
import {
  BaseDescription,
  BaseName,
  BaseSlug,
  RootId,
  RootState,
  TempoCreatedAt,
  TempoDeletedAt,
  TempoUpdatedAt,
} from '../../../primitives'
import { Team, TeamAlreadyExistsError, type ITeamRepository } from '../domain'

export class AddTeam {
  private readonly _teamRepository: ITeamRepository

  constructor(teamRepository: ITeamRepository) {
    this._teamRepository = teamRepository
  }

  async handler(id: string, name: string, description: string): Promise<void> {
    const teamName: BaseName = BaseName.create(name)
    const teamSlug: BaseSlug = BaseSlug.create(teamName.value)

    const teamExists: boolean =
      await this._teamRepository.ensureAlreadyExists(teamSlug)
    if (teamExists) throw new TeamAlreadyExistsError('Team already exists!')

    return await this._teamRepository.add(
      new Team(
        RootId.create(id),
        teamSlug,
        teamName,
        BaseDescription.create(description),
        RootState.create('ACTIVE'),
        TempoCreatedAt.create(getTemporalNow()),
        TempoUpdatedAt.create(getTemporalNow()),
        TempoDeletedAt.create(null)
      )
    )
  }
}
