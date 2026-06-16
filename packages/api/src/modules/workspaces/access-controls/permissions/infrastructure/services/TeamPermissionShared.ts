import type { IBaseRepository } from '../../../../../primitives'
import {
  AddTeamPermission,
  EditTeamPermission,
  FindAllTeamPermission,
  FindOneTeamPermission,
  RemoveTeamPermission,
  ToggleTeamPermission,
} from '../../application'
import type { TeamPermission, TeamPermissionDto } from '../../domain'

export class TeamPermissionShared {
  private readonly _add: AddTeamPermission
  private readonly _edit: EditTeamPermission
  private readonly _toggle: ToggleTeamPermission
  private readonly _remove: RemoveTeamPermission
  private readonly _findAll: FindAllTeamPermission
  private readonly _findOne: FindOneTeamPermission

  constructor(teamPermissionRepository: IBaseRepository<TeamPermission>) {
    this._add = new AddTeamPermission(teamPermissionRepository)
    this._edit = new EditTeamPermission(teamPermissionRepository)
    this._toggle = new ToggleTeamPermission(teamPermissionRepository)
    this._remove = new RemoveTeamPermission(teamPermissionRepository)
    this._findAll = new FindAllTeamPermission(teamPermissionRepository)
    this._findOne = new FindOneTeamPermission(teamPermissionRepository)
  }

  async add(id: string, name: string, description: string): Promise<void> {
    return await this._add.handler(id, name, description)
  }

  async edit(id: string, name: string, description: string): Promise<void> {
    return await this._edit.handler(id, name, description)
  }

  async toggle(id: string): Promise<void> {
    return await this._toggle.handler(id)
  }

  async remove(id: string): Promise<void> {
    return await this._remove.handler(id)
  }

  async findAll(): Promise<TeamPermissionDto[]> {
    return await this._findAll.handler()
  }

  async findOne(id: string): Promise<TeamPermissionDto> {
    return await this._findOne.handler(id)
  }
}
