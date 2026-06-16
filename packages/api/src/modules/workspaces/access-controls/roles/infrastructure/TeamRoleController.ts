import type { Request, Response, NextFunction } from 'express'
import {
  baseRequestSchema,
  idBaseRequestSchema,
  type BaseRequest,
  type IdBaseRequest,
} from '../../../../primitives'
import type { BaseResponse } from '../../../../../types'
import { serviceContainer } from '../../../../../shared/service-container'
import {
  TeamRoleAlreadyExistsError,
  TeamRoleAlreadyHasThatTeamPermissionError,
  TeamRoleDoesNotHaveThatTeamPermissionError,
  TeamRoleDto,
  TeamRoleNotFoundError,
} from '../domain'
import {
  teamRoleteamPermissionRequestSchema,
  type TeamRoleTeamPermissionRequest,
} from './services'
import {
  TeamPermissionDto,
  TeamPermissionNotFoundError,
} from '../../permissions'

export class TeamRoleController {
  async add(
    req: Request<BaseRequest>,
    res: Response<BaseResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { id, name, description } = await baseRequestSchema.parseAsync(
        req.body
      )

      await serviceContainer.workspace.accessControl.role.add(
        id,
        name,
        description
      )

      res
        .status(201)
        .json({ message: 'TeamRole added successfully!', state: true })
    } catch (error) {
      if (error instanceof TeamRoleAlreadyExistsError)
        res.status(422).json({ message: error.message, state: false })

      next(error)
    }
  }

  async addTeamPermissionToTeamRole(
    req: Request<TeamRoleTeamPermissionRequest>,
    res: Response<BaseResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { teamRoleId, teamPermissionId } =
        await teamRoleteamPermissionRequestSchema.parseAsync(req.body)

      await serviceContainer.workspace.accessControl.role.addTeamPermissionToTeamRole(
        teamRoleId,
        teamPermissionId
      )

      res.status(201).json({
        message: 'TeamRoleTeamPermssion added successfully!',
        state: true,
      })
    } catch (error) {
      if (
        error instanceof TeamRoleNotFoundError ||
        error instanceof TeamPermissionNotFoundError
      )
        res.status(404).json({ message: error.message, state: false })

      if (error instanceof TeamRoleAlreadyHasThatTeamPermissionError)
        res.status(422).json({ message: error.message, state: false })

      next(error)
    }
  }

  async edit(
    req: Request<BaseRequest>,
    res: Response<BaseResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { id, name, description } = await baseRequestSchema.parseAsync(
        req.body
      )

      await serviceContainer.workspace.accessControl.role.edit(
        id,
        name,
        description
      )

      res
        .status(200)
        .json({ message: 'TeamRole edited successfully!', state: true })
    } catch (error) {
      if (error instanceof TeamRoleNotFoundError)
        res.status(404).json({ message: error.message, state: false })

      if (error instanceof TeamRoleAlreadyExistsError)
        res.status(422).json({ message: error.message, state: false })

      next(error)
    }
  }

  async toggle(
    req: Request<IdBaseRequest>,
    res: Response<BaseResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { id } = await idBaseRequestSchema.parseAsync(req.body)

      await serviceContainer.workspace.accessControl.role.toggle(id)

      res
        .status(200)
        .json({ message: 'TeamRole toggled successfully!', state: true })
    } catch (error) {
      if (error instanceof TeamRoleNotFoundError)
        res.status(404).json({ message: error.message, state: false })

      next(error)
    }
  }

  async remove(
    req: Request<IdBaseRequest>,
    res: Response<BaseResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { id } = await idBaseRequestSchema.parseAsync(req.body)

      await serviceContainer.workspace.accessControl.role.remove(id)

      res
        .status(200)
        .json({ message: 'TeamRole removed successfully!', state: true })
    } catch (error) {
      if (error instanceof TeamRoleNotFoundError)
        res.status(404).json({ message: error.message, state: false })

      next(error)
    }
  }

  async removeTeamPermissionToTeamRole(
    req: Request<TeamRoleTeamPermissionRequest>,
    res: Response<BaseResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { teamRoleId, teamPermissionId } =
        await teamRoleteamPermissionRequestSchema.parseAsync(req.body)

      await serviceContainer.workspace.accessControl.role.removeTeamPermissionToTeamRole(
        teamRoleId,
        teamPermissionId
      )

      res.status(200).json({
        message: 'TeamRoleTeamPermssion removed successfully!',
        state: true,
      })
    } catch (error) {
      if (
        error instanceof TeamRoleNotFoundError ||
        error instanceof TeamPermissionNotFoundError ||
        error instanceof TeamRoleDoesNotHaveThatTeamPermissionError
      )
        res.status(404).json({ message: error.message, state: false })

      next(error)
    }
  }

  async findAll(
    _req: Request,
    res: Response<TeamRoleDto[]>,
    next: NextFunction
  ): Promise<void> {
    try {
      const teamRoles: TeamRoleDto[] =
        await serviceContainer.workspace.accessControl.role.findAll()

      res.status(200).json(teamRoles)
    } catch (error) {
      next(error)
    }
  }

  async findOne(
    req: Request<IdBaseRequest>,
    res: Response<TeamRoleDto | BaseResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { id } = await idBaseRequestSchema.parseAsync(req.params)

      const teamRole: TeamRoleDto =
        await serviceContainer.workspace.accessControl.role.findOne(id)

      res.status(200).json(teamRole)
    } catch (error) {
      if (error instanceof TeamRoleNotFoundError)
        res.status(404).json({ message: error.message, state: false })

      next(error)
    }
  }

  async findTeamPermissionsForTeamRole(
    req: Request<IdBaseRequest>,
    res: Response<TeamPermissionDto[] | BaseResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { id } = await idBaseRequestSchema.parseAsync(req.params)

      const teamPermissions: TeamPermissionDto[] =
        await serviceContainer.workspace.accessControl.role.findTeamPermissionsForTeamRole(
          id
        )

      res.status(200).json(teamPermissions)
    } catch (error) {
      if (error instanceof TeamRoleNotFoundError)
        res.status(404).json({ message: error.message, state: false })

      next(error)
    }
  }
}
