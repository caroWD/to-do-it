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
import { TeamPermission } from '../../domain'

export class TeamPermissionMapper {
  public static async mapToTeamPermission(
    teamPermission: BaseSelect
  ): Promise<TeamPermission> {
    return new TeamPermission(
      RootId.create(teamPermission.id),
      BaseSlug.create(teamPermission.slug),
      BaseName.create(teamPermission.name),
      BaseDescription.create(teamPermission.description),
      RootState.create(
        teamPermission.state === 'active' ? 'ACTIVE' : 'ARCHIVED'
      ),
      TempoCreatedAt.create(getTemporalFrom(teamPermission.createdAt)),
      TempoUpdatedAt.create(getTemporalFrom(teamPermission.updatedAt)),
      TempoDeletedAt.create(
        !teamPermission.deletedAt
          ? null
          : getTemporalFrom(teamPermission.deletedAt)
      )
    )
  }

  public static async mapToTeamPermissionInsert(
    teamPermission: TeamPermission
  ): Promise<BaseInsert> {
    return {
      id: teamPermission.id.value,
      slug: teamPermission.slug.value,
      name: teamPermission.name.value,
      description: teamPermission.description.value,
      state: teamPermission.state.value === 'ACTIVE' ? 'active' : 'archived',
      createdAt: teamPermission.createdAt.value.toJSON(),
      updatedAt: teamPermission.updatedAt.value.toJSON(),
      deletedAt: teamPermission.deletedAt.value?.toJSON() || null,
    }
  }
}
