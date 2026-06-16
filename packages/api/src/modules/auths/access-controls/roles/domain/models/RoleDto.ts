export class RoleDto {
  id: string
  name: string
  description: string
  state: boolean
  createdAt: string
  updatedAt: string
  archivedAt: string | null

  constructor(
    id: string,
    name: string,
    description: string,
    state: boolean,
    createdAt: string,
    updatedAt: string,
    archivedAt: string | null
  ) {
    this.id = id
    this.name = name
    this.description = description
    this.state = state
    this.createdAt = createdAt
    this.updatedAt = updatedAt
    this.archivedAt = archivedAt
  }
}
