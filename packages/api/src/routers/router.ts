import { Router } from 'express'
import {
  permissionRouter,
  roleRouter,
  teamPermissionRouter,
  teamRoleRouter,
  teamRouter,
  userRouter,
} from '../modules'

export const router: Router = Router()

router.use('/permission', permissionRouter)
router.use('/role', roleRouter)
router.use('/user', userRouter)

router.use('/team/permission', teamPermissionRouter)
router.use('/team/role', teamRoleRouter)
router.use('/team', teamRouter)
