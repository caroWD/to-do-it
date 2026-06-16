import { RootId } from '../../../../primitives'
import { RoleNotFoundError, type IRoleRepository, type Role } from '../domain'

export class RemoveRole {
  private readonly _roleRepository: IRoleRepository

  constructor(roleRepository: IRoleRepository) {
    this._roleRepository = roleRepository
  }

  async handler(id: string): Promise<void> {
    const roleToRemove: Role | null = await this._roleRepository.findOne(
      RootId.create(id)
    )
    if (!roleToRemove) throw new RoleNotFoundError('Role not found!')

    return await this._roleRepository.remove(roleToRemove.id)
  }
}
