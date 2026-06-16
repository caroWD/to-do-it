import { getTemporalNow } from '../../../../../helpers'
import {
  BaseDescription,
  BaseName,
  BaseSlug,
  RootId,
  RootState,
  TempoCreatedAt,
  TempoDeletedAt,
  TempoUpdatedAt,
} from '../../../../primitives'
import {
  Role,
  RoleAlreadyExistsError,
  RoleNotFoundError,
  type IRoleRepository,
} from '../domain'

export class EditRole {
  private readonly _roleRepository: IRoleRepository

  constructor(roleRepository: IRoleRepository) {
    this._roleRepository = roleRepository
  }

  async handler(id: string, name: string, description: string): Promise<void> {
    const roleToEdit: Role | null = await this._roleRepository.findOne(
      RootId.create(id)
    )
    if (!roleToEdit) throw new RoleNotFoundError('Role not found!')

    const roleName: BaseName = BaseName.create(name)
    const roleSlug: BaseSlug = BaseSlug.create(roleName.value)

    if (roleSlug.value !== roleToEdit.slug.value) {
      const roleExists: boolean =
        await this._roleRepository.ensureAlreadyExists(roleSlug)
      if (roleExists) throw new RoleAlreadyExistsError('Role already exists!')
    }

    return await this._roleRepository.edit(
      new Role(
        roleToEdit.id,
        roleSlug,
        roleName,
        BaseDescription.create(description),
        RootState.create('ACTIVE'),
        TempoCreatedAt.create(getTemporalNow()),
        TempoUpdatedAt.create(getTemporalNow()),
        TempoDeletedAt.create(null)
      )
    )
  }
}
