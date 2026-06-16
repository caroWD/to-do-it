import {
  UserNotFoundError,
  type IUserRepository,
  type User,
} from '../../../auths'
import { RootId } from '../../../primitives'
import {
  TeamNotFoundError,
  UserDoesNotExistsOnTeamError,
  type ITeamRepository,
  type Team,
} from '../domain'

export class RemoveUserForTeam {
  private readonly _teamRepository: ITeamRepository
  private readonly _userRepository: IUserRepository

  constructor(
    teamRepository: ITeamRepository,
    userRepository: IUserRepository
  ) {
    this._teamRepository = teamRepository
    this._userRepository = userRepository
  }

  async handler(teamId: string, userId: string): Promise<void> {
    const team: Team | null = await this._teamRepository.findOne(
      RootId.create(teamId)
    )
    if (!team) throw new TeamNotFoundError('Team not found!')

    const user: User | null = await this._userRepository.findOne(
      RootId.create(userId)
    )
    if (!user) throw new UserNotFoundError('User not found!')

    const userExistsOnTeam: boolean =
      await this._teamRepository.ensureUserAlreadyExistsOnTeam(team.id, user.id)
    if (!userExistsOnTeam)
      throw new UserDoesNotExistsOnTeamError('User does not exists on Team!')

    return await this._teamRepository.removeTeamUser(team.id, user.id)
  }
}
