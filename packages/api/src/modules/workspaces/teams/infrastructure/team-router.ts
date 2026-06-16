import { Router } from 'express'
import { TeamController } from './TeamController.ts'

const teamController = new TeamController()

export const teamRouter: Router = Router()

teamRouter.post('/', teamController.add)
teamRouter.post('/user', teamController.addUserToTeam)
teamRouter.put('/', teamController.edit)
teamRouter.put('/user', teamController.editUserForTeam)
teamRouter.get('/', teamController.findAll)
teamRouter.get('/:id', teamController.findOne)
teamRouter.get('/:id/user', teamController.findUsersByTeam)
teamRouter.delete('/', teamController.remove)
teamRouter.delete('/user', teamController.removeUserForTeam)
teamRouter.patch('/', teamController.toggle)
teamRouter.patch('/user', teamController.toggleUserForTeam)
