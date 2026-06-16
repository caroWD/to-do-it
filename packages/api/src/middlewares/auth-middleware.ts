import type { RequestHandler } from 'express'
import { jwtVerify, type JWTPayload } from 'jose'
import { JWT_SECRET } from '../config'
import type { AuthUser } from '../types'

export const authMiddleware: RequestHandler = async (req, _, next) => {
  const token = req.cookies.access_token as string

  try {
    const { payload } = await jwtVerify(
      token,
      new TextEncoder().encode(JWT_SECRET)
    )

    req.session.auth = payload as AuthUser & JWTPayload
  } catch {
    req.session.auth = null
  }

  next()
}
