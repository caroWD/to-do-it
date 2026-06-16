import { genSaltSync, hashSync } from 'bcryptjs'
import type { usersTableSqlite } from '../../db'
import { SALT_ROUNDS } from '..'

export const usersAdminRecords: (typeof usersTableSqlite.$inferInsert)[] = [
  {
    id: '019ecd9d-60fb-764e-b5ea-4514860f4198',
    handle: '@admin-john',
    firstName: 'Jhon',
    lastName: 'Doe',
    email: 'admin.john@todoit.com',
    password: hashSync('Admin123/*', genSaltSync(Number(SALT_ROUNDS))),
    roleId: '019e41c6-5bf5-79d5-8ca7-d3ade49c448c',
    avatar: 'https://randomuser.me/api/portraits/med/men/30.jpg',
  },
  {
    id: '019ecdf8-730a-755f-b174-4f2dd57880de',
    handle: '@suport-john',
    firstName: 'John',
    lastName: 'Wick',
    email: 'suport.john@todoit.com',
    password: hashSync('Suport123/*', genSaltSync(Number(SALT_ROUNDS))),
    roleId: '019e41c6-8e57-72f2-b071-4221492f0f69',
    avatar: 'https://randomuser.me/api/portraits/med/men/69.jpg',
  },
]
