import express from 'express'
import cookieParser from 'cookie-parser'
import {
  corsMiddleware,
  errorHandlerMiddleware,
  sessionMiddleware,
  authMiddleware,
} from './middlewares'
import { router } from './routers'

export const api = express()

api.use(express.json())
api.use(corsMiddleware())
api.use(cookieParser())
api.use(sessionMiddleware())
api.use(authMiddleware)

api.use('/api/v01', router)

api.use(errorHandlerMiddleware)
