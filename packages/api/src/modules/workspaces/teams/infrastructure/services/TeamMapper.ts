import { getTemporalFrom } from '../../../../../helpers'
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
} from '../../../../primitives'
import { Team } from '../../domain'

export class TeamMapper {
  public static async mapToTeam(team: BaseSelect): Promise<Team> {
    return new Team(
      RootId.create(team.id),
      BaseSlug.create(team.slug),
      BaseName.create(team.name),
      BaseDescription.create(team.description),
      RootState.create(team.state === 'active' ? 'ACTIVE' : 'ARCHIVED'),
      TempoCreatedAt.create(getTemporalFrom(team.createdAt)),
      TempoUpdatedAt.create(getTemporalFrom(team.updatedAt)),
      TempoDeletedAt.create(
        !team.deletedAt ? null : getTemporalFrom(team.deletedAt)
      )
    )
  }

  public static async mapToTeamInsert(team: Team): Promise<BaseInsert> {
    return {
      id: team.id.value,
      slug: team.slug.value,
      name: team.name.value,
      description: team.description.value,
      createdAt: team.createdAt.value.toJSON(),
      updatedAt: team.updatedAt.value.toJSON(),
      deletedAt: team.deletedAt.value?.toJSON() || null,
      state: team.state.value === 'ACTIVE' ? 'active' : 'archived',
    }
  }
}
