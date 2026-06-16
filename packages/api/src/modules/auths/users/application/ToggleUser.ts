import { RootId } from '../../../primitives'
import { UserNotFoundError, type IUserRepository, type User } from '../domain'

export class ToggleUser {
  private readonly _userRepository: IUserRepository

  constructor(userRepository: IUserRepository) {
    this._userRepository = userRepository
  }

  async handler(id: string): Promise<void> {
    const userToToggle: User | null = await this._userRepository.findOne(
      RootId.create(id)
    )
    if (!userToToggle) throw new UserNotFoundError('User not found!')

    return await this._userRepository.toggle(userToToggle.id)
  }
}
