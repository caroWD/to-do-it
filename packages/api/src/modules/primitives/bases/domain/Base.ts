import { Root, RootId, RootState } from '../../roots'
import type {
  TempoCreatedAt,
  TempoDeletedAt,
  TempoUpdatedAt,
} from '../../tempos'
import type { BaseDescription, BaseName, BaseSlug } from './value-objects'

export abstract class Base extends Root {
  private _slug: BaseSlug
  private _name: BaseName
  private _description: BaseDescription

  constructor(
    id: RootId,
    slug: BaseSlug,
    name: BaseName,
    description: BaseDescription,
    state: RootState,
    createdAt: TempoCreatedAt,
    updatedAt: TempoUpdatedAt,
    deletedAt: TempoDeletedAt
  ) {
    super(id, state, createdAt, updatedAt, deletedAt)
    this._slug = slug
    this._name = name
    this._description = description
  }

  get slug(): BaseSlug {
    return this._slug
  }

  get name(): BaseName {
    return this._name
  }

  get description(): BaseDescription {
    return this._description
  }
}
