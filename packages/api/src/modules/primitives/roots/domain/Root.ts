import {
  Tempo,
  TempoCreatedAt,
  TempoDeletedAt,
  TempoUpdatedAt,
} from '../../tempos'
import type { RootId, RootState } from './value-objects'

export abstract class Root extends Tempo {
  private _id: RootId
  private _state: RootState

  constructor(
    id: RootId,
    state: RootState,
    createdAt: TempoCreatedAt,
    updatedAt: TempoUpdatedAt,
    deletedAt: TempoDeletedAt
  ) {
    super(createdAt, updatedAt, deletedAt)
    this._id = id
    this._state = state
  }

  get id(): RootId {
    return this._id
  }

  get state(): RootState {
    return this._state
  }
}
