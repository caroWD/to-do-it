import 'express-session'
import type { JWTPayload } from 'jose'

declare module 'bun' {
  interface Env {
    PORT?: number
    DB_FILE_NAME?: string
    ACCEPTED_ORIGINS?: string
    SALT_ROUNDS?: number
    JWT_SECRET?: string
    JWT_ALG?: string
    JWT_ISSUER?: string
    JWT_CLAIM?: string
  }
}

export type AuthUser = {
  id: string
  handle: string
  fullName: string
  email: string
  roleId: string
  roleName: string
  isAdmin: boolean
}

declare module 'express-session' {
  interface SessionData {
    auth: (AuthUser & JWTPayload) | null
  }
}

export type AuthResponse = {
  message: string
  state: boolean
  token: string | null
}

export type BaseResponse = Omit<AuthResponse, 'token'>
