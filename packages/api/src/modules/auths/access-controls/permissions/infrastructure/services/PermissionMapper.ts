import { getTemporalFrom } from '../../../../../../helpers'
import {
  BaseDescription,
  BaseName,
  BaseSlug,
  RootId,
  RootState,
  TempoCreatedAt,
  TempoDeletedAt,
  TempoUpdatedAt,
  type BaseInsert,
  type BaseSelect,
} from '../../../../../primitives'
import { Permission } from '../../domain'

export class PermissionMapper {
  public static async mapToPermission(
    permission: BaseSelect
  ): Promise<Permission> {
    return new Permission(
      RootId.create(permission.id),
      BaseSlug.create(permission.slug),
      BaseName.create(permission.name),
      BaseDescription.create(permission.description),
      RootState.create(permission.state === 'active' ? 'ACTIVE' : 'ARCHIVED'),
      TempoCreatedAt.create(getTemporalFrom(permission.createdAt)),
      TempoUpdatedAt.create(getTemporalFrom(permission.updatedAt)),
      TempoDeletedAt.create(
        !permission.deletedAt ? null : getTemporalFrom(permission.deletedAt)
      )
    )
  }

  public static async mapToPermissionInsert(
    permission: Permission
  ): Promise<BaseInsert> {
    return {
      id: permission.id.value,
      slug: permission.slug.value,
      name: permission.name.value,
      description: permission.description.value,
      state: permission.state.value === 'ACTIVE' ? 'active' : 'archived',
      createdAt: permission.createdAt.value.toJSON(),
      updatedAt: permission.updatedAt.value.toJSON(),
      deletedAt: !permission.deletedAt.value
        ? null
        : permission.deletedAt.value.toJSON(),
    }
  }
}
