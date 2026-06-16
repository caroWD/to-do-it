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
  PermissionAlreadyExistsError,
  PermissionDto,
  PermissionNotFoundError,
} from '../domain'

export class PermissionController {
  async add(
    req: Request<BaseRequest>,
    res: Response<BaseResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { id, name, description } = await baseRequestSchema.parseAsync(
        req.body
      )

      await serviceContainer.auth.accessControl.permission.add(
        id,
        name,
        description
      )

      res
        .status(201)
        .json({ message: 'Permission added successfully!', state: true })
    } catch (error) {
      if (error instanceof PermissionAlreadyExistsError)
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

      await serviceContainer.auth.accessControl.permission.edit(
        id,
        name,
        description
      )

      res
        .status(200)
        .json({ message: 'Permission edited successfully!', state: true })
    } catch (error) {
      if (error instanceof PermissionNotFoundError)
        res.status(404).json({ message: error.message, state: false })

      if (error instanceof PermissionAlreadyExistsError)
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

      await serviceContainer.auth.accessControl.permission.toggle(id)

      res
        .status(200)
        .json({ message: 'Permission archived successfully!', state: true })
    } catch (error) {
      if (error instanceof PermissionNotFoundError)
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

      await serviceContainer.auth.accessControl.permission.remove(id)

      res
        .status(200)
        .json({ message: 'Permission removed successfully!', state: true })
    } catch (error) {
      if (error instanceof PermissionNotFoundError)
        res.status(404).json({ message: error.message, state: false })

      next(error)
    }
  }

  async findAll(
    _req: Request,
    res: Response<PermissionDto[]>,
    next: NextFunction
  ): Promise<void> {
    try {
      const permissions: PermissionDto[] =
        await serviceContainer.auth.accessControl.permission.findAll()

      res.status(200).json(permissions)
    } catch (error) {
      next(error)
    }
  }

  async findOne(
    req: Request<IdBaseRequest>,
    res: Response<PermissionDto | BaseResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { id } = await idBaseRequestSchema.parseAsync(req.params)

      const permission: PermissionDto =
        await serviceContainer.auth.accessControl.permission.findOne(id)

      res.status(200).json(permission)
    } catch (error) {
      if (error instanceof PermissionNotFoundError)
        res.status(404).json({ message: error.message, state: false })

      if (error instanceof PermissionAlreadyExistsError)
        res.status(422).json({ message: error.message, state: false })

      next(error)
    }
  }
}
