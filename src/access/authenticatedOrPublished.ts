import type { Access } from 'payload'
import { User } from '@/payload-types'
import type { Where } from 'payload'

export const authenticatedOrPublished: Access<User> = ({ req: { user } }): Where | true => {
  if (user) {
    const allowedRoles: User['roles'] = ['admin', 'editor', 'contributor']
    if (allowedRoles.some((role) => user.roles.includes(role))) {
      return true
    }
  }

  return {
    _status: {
      equals: 'published',
    },
  }
}
