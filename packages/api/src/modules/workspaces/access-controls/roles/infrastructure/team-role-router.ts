import { Router } from 'express'
import { TeamRoleController } from './TeamRoleController.ts'

const teamRoleController = new TeamRoleController()

export const teamRoleRouter: Router = Router()

teamRoleRouter.post('/', teamRoleController.add)
teamRoleRouter.post(
  '/permission',
  teamRoleController.addTeamPermissionToTeamRole
)
teamRoleRouter.put('/', teamRoleController.edit)
teamRoleRouter.patch('/', teamRoleController.toggle)
teamRoleRouter.delete('/', teamRoleController.remove)
teamRoleRouter.delete(
  '/permission',
  teamRoleController.removeTeamPermissionToTeamRole
)
teamRoleRouter.get('/', teamRoleController.findAll)
teamRoleRouter.get('/:id', teamRoleController.findOne)
teamRoleRouter.get(
  '/:id/permission',
  teamRoleController.findTeamPermissionsForTeamRole
)
