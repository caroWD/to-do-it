import session from 'express-session'
import { JWT_SECRET } from '../config'

export const sessionMiddleware = () =>
  session({
    secret: new TextEncoder().encode(JWT_SECRET),
    resave: false,
    saveUninitialized: true,
  })
