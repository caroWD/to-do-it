import type { Request, Response, NextFunction } from 'express'
import {
  addUserRequestSchema,
  authUserRequestSchema,
  editPasswordUserRequestSchema,
  editUserRequestSchema,
  type AddUserRequest,
  type AuthUserRequest,
  type EditPasswordUserRequest,
  type EditUserRequest,
} from './services'
import type { AuthResponse, BaseResponse } from '../../../../types'
import { serviceContainer } from '../../../../shared/service-container'
import { RoleNotFoundError } from '../../access-controls'
import {
  UnauthorizedUserError,
  UserAuthDto,
  UserEmailAlreadyExistsError,
  UserHandleAlreadyExistsError,
  UserNotFoundError,
  type UserDto,
} from '../domain'
import { TeamDto } from '../../../workspaces'
import { SignJWT } from 'jose'
import {
  JWT_ALG,
  JWT_CLAIM,
  JWT_ISSUER,
  JWT_SECRET,
  NODE_ENV,
} from '../../../../config'
import { idBaseRequestSchema, type IdBaseRequest } from '../../../primitives'

const adminRoles: string[] = ['Super admin', 'Technical support']

const roleIdStandarUser = '019e41c6-deae-7af1-9511-f29da7a3d5d1'

export class UserController {
  async add(
    req: Request<AddUserRequest>,
    res: Response<BaseResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { auth } = req.session

      const {
        id,
        handle,
        firstName,
        lastName,
        email,
        password,
        avatar,
        roleId,
      } = await addUserRequestSchema.parseAsync(req.body)

      if (
        (!auth && roleId && roleId !== roleIdStandarUser) ||
        (auth &&
          !adminRoles.includes(auth.roleName) &&
          roleId &&
          roleId !== roleIdStandarUser)
      )
        throw new UnauthorizedUserError('Unauthorized user!')

      await serviceContainer.auth.user.add(
        id,
        handle,
        firstName,
        lastName,
        email,
        password,
        !avatar ? null : avatar,
        !roleId ? roleIdStandarUser : roleId
      )

      res.status(201).json({ message: 'User successfully added!', state: true })
      return
    } catch (error) {
      if (error instanceof UnauthorizedUserError) {
        res.status(401).json({ message: error.message, state: false })
        return
      }

      if (
        error instanceof UserHandleAlreadyExistsError ||
        error instanceof UserEmailAlreadyExistsError
      ) {
        res.status(422).json({ message: error.message, state: false })
        return
      }

      if (
        error instanceof RoleNotFoundError ||
        error instanceof UserNotFoundError
      ) {
        res.status(404).json({ message: error.message, state: false })
        return
      }

      next(error)
    }
  }

  async auth(
    req: Request<AuthUserRequest>,
    res: Response<AuthResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { handle, password } = await authUserRequestSchema.parseAsync(
        req.body
      )

      const user: UserAuthDto = await serviceContainer.auth.user.auth(
        handle,
        password
      )

      const token = await new SignJWT({
        [JWT_CLAIM]: true,
        id: user.id,
        handle: user.handle,
        fullName: user.fullName,
        email: user.emial,
        roleId: user.roleId,
        roleName: user.roleName,
        isAdmin: adminRoles.includes(user.roleName),
      })
        .setProtectedHeader({ alg: JWT_ALG })
        .setIssuedAt()
        .setIssuer(JWT_ISSUER)
        .setAudience(user.id)
        .setExpirationTime('1h')
        .sign(new TextEncoder().encode(JWT_SECRET))

      res
        .status(200)
        .cookie('access_token', token, {
          httpOnly: true,
          secure: NODE_ENV === 'production',
          sameSite: 'strict',
          maxAge: 1000 * 60 * 60,
        })
        .json({ message: 'Authorized user!', state: true, token })

      return
    } catch (error) {
      if (error instanceof UnauthorizedUserError) {
        res
          .status(401)
          .json({ message: error.message, state: false, token: null })
        return
      }

      next(error)
    }
  }

  async editPassword(
    req: Request<EditPasswordUserRequest>,
    res: Response<BaseResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { auth } = req.session
      if (!auth) throw new UnauthorizedUserError('Unauthorized user!')

      const { id, current, next } =
        await editPasswordUserRequestSchema.parseAsync(req.body)

      if (auth.id !== id) throw new UnauthorizedUserError('Unauthorized user!')

      await serviceContainer.auth.user.editPassword(id, current, next)

      res
        .status(200)
        .json({ message: 'User successfully edited!', state: true })

      return
    } catch (error) {
      if (error instanceof UserNotFoundError) {
        res.status(404).json({ message: error.message, state: false })
        return
      }

      if (error instanceof UnauthorizedUserError) {
        res.status(401).json({ message: error.message, state: false })
        return
      }

      next(error)
    }
  }

  async edit(
    req: Request<EditUserRequest>,
    res: Response<BaseResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { auth } = req.session
      if (!auth) throw new UnauthorizedUserError('Unauthorized user!')

      const { id, handle, firstName, lastName, email, avatar, roleId } =
        await editUserRequestSchema.parseAsync(req.body)

      if (auth.id !== id) throw new UnauthorizedUserError('Unauthorized user!')

      await serviceContainer.auth.user.edit(
        id,
        handle,
        firstName,
        lastName,
        email,
        !avatar ? null : avatar,
        !roleId ? auth.roleId : roleId
      )

      res
        .status(200)
        .json({ message: 'User successfully edited!', state: true })

      return
    } catch (error) {
      if (error instanceof UnauthorizedUserError) {
        res.status(401).json({ message: error.message, state: false })
        return
      }

      if (
        error instanceof UserNotFoundError ||
        error instanceof RoleNotFoundError
      ) {
        res.status(404).json({ message: error.message, state: false })
        return
      }

      if (
        error instanceof UserHandleAlreadyExistsError ||
        error instanceof UserEmailAlreadyExistsError
      ) {
        res.status(422).json({ message: error.message, state: false })
        return
      }

      next(error)
    }
  }

  async findAll(
    req: Request,
    res: Response<UserDto[] | BaseResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { auth } = req.session
      if (!auth) throw new UnauthorizedUserError('Unauthorized user!')

      const users: UserDto[] = await serviceContainer.auth.user.findAll()

      res.status(200).json(users)
      return
    } catch (error) {
      if (error instanceof UnauthorizedUserError) {
        res.status(401).json({ message: error.message, state: false })
        return
      }

      next(error)
    }
  }

  async findOne(
    req: Request<IdBaseRequest>,
    res: Response<UserDto | BaseResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { auth } = req.session
      if (!auth) throw new UnauthorizedUserError('Unauthorized user!')

      const { id } = await idBaseRequestSchema.parseAsync(req.params)

      const user: UserDto = await serviceContainer.auth.user.findOne(id)

      res.status(200).json(user)
      return
    } catch (error) {
      if (error instanceof UnauthorizedUserError) {
        res.status(401).json({ message: error.message, state: false })
        return
      }

      if (
        error instanceof UserNotFoundError ||
        error instanceof RoleNotFoundError
      ) {
        res.status(404).json({ message: error.message, state: false })
        return
      }

      next(error)
    }
  }

  async findTeams(
    req: Request<IdBaseRequest>,
    res: Response<TeamDto[] | BaseResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { auth } = req.session
      if (!auth) throw new UnauthorizedUserError('Unauthorized user!')

      const { id } = await idBaseRequestSchema.parseAsync(req.params)

      const teams: TeamDto[] = await serviceContainer.auth.user.findTeams(id)

      res.status(200).json(teams)
      return
    } catch (error) {
      if (error instanceof UnauthorizedUserError) {
        res.status(401).json({ message: error.message, state: false })
        return
      }

      if (error instanceof UserNotFoundError) {
        res.status(404).json({ message: error.message, state: false })
        return
      }

      next(error)
    }
  }

  async remove(
    req: Request<IdBaseRequest>,
    res: Response<BaseResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { auth } = req.session
      if (!auth || !adminRoles.includes(auth.roleName))
        throw new UnauthorizedUserError('Unauthorized user!')

      const { id } = await idBaseRequestSchema.parseAsync(req.body)

      await serviceContainer.auth.user.remove(id)

      res
        .status(200)
        .json({ message: 'User successfully removed!', state: true })

      return
    } catch (error) {
      if (error instanceof UnauthorizedUserError) {
        res.status(401).json({ message: error.message, state: false })
        return
      }

      if (error instanceof UserNotFoundError) {
        res.status(404).json({ message: error.message, state: false })
        return
      }

      next(error)
    }
  }

  async toggle(
    req: Request<IdBaseRequest>,
    res: Response<BaseResponse>,
    next: NextFunction
  ): Promise<void> {
    try {
      const { auth } = req.session
      if (!auth) throw new UnauthorizedUserError('Unauthorized user!')

      const { id } = await idBaseRequestSchema.parseAsync(req.body)

      if (auth.id !== id) throw new UnauthorizedUserError('Unauthorized user!')

      await serviceContainer.auth.user.toggle(id)

      res
        .status(200)
        .json({ message: 'User successfully toggled!', state: true })

      return
    } catch (error) {
      if (error instanceof UnauthorizedUserError) {
        res.status(401).json({ message: error.message, state: false })
        return
      }

      if (error instanceof UserNotFoundError) {
        res.status(404).json({ message: error.message, state: false })
        return
      }

      next(error)
    }
  }
}
