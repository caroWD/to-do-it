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
import { TeamRole } from '../../domain'

export class TeamRoleMapper {
  public static async mapToTeamRole(teamRole: BaseSelect): Promise<TeamRole> {
    return new TeamRole(
      RootId.create(teamRole.id),
      BaseSlug.create(teamRole.slug),
      BaseName.create(teamRole.name),
      BaseDescription.create(teamRole.description),
      RootState.create(teamRole.state === 'active' ? 'ACTIVE' : 'ARCHIVED'),
      TempoCreatedAt.create(getTemporalFrom(teamRole.createdAt)),
      TempoUpdatedAt.create(getTemporalFrom(teamRole.updatedAt)),
      TempoDeletedAt.create(
        !teamRole.deletedAt ? null : getTemporalFrom(teamRole.deletedAt)
      )
    )
  }

  public static async mapToTeamRoleInsert(
    teamRole: TeamRole
  ): Promise<BaseInsert> {
    return {
      id: teamRole.id.value,
      slug: teamRole.slug.value,
      name: teamRole.name.value,
      description: teamRole.description.value,
      state: teamRole.state.value === 'ACTIVE' ? 'active' : 'archived',
      createdAt: teamRole.createdAt.value.toJSON(),
      updatedAt: teamRole.updatedAt.value.toJSON(),
      deletedAt: teamRole.deletedAt.value?.toJSON() || null,
    }
  }
}
