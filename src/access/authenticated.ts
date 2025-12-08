import type { Access, AccessArgs, FieldAccess } from 'payload'

import type { User } from '@/payload-types'

type isAuthenticated = (args: AccessArgs<User>) => boolean

export const authenticated: isAuthenticated = ({ req: { user } }) => {
  return Boolean(user)
}
export const readAndUpdateAuthentication: Access<User> = ({ req: { user } }) => {
  if (user) {
    if (user.roles.includes('admin')) return true
    return {
      id: {
        equals: user.id,
      },
    }
  }
  return false
}

export const CreateAndDeleteAuthentication: Access<User> = ({ req: { user } }) => {
  if (user) return user.roles.includes('admin')
  return false
}

export const FieldUpdateAuthentication: FieldAccess<User> = ({ req: { user } }) => {
  if (user) return user.roles.includes('admin')
  return false
}

export const CreateCollectionAuthentication: Access<User> = ({ req: { user } }) => {
  if (!user) return false
  const allowedRoles: User['roles'] = ['admin', 'editor', 'contributor']
  return allowedRoles.some((role) => user.roles.includes(role))
}

export const DeleteCollectionAuthentication: Access<User> = ({ req: { user } }) => {
  if (user) {
    if (user.roles.includes('admin')) return true
    return {
      id: {
        equals: user.id,
      },
    }
  }

  return false
}

export const UpdateCollectionAuthentication: Access<User> = ({ req: { user } }) => {
  if (user) {
    if (user.roles.includes('admin') || user.roles.includes('editor')) return true
    return {
      id: {
        equals: user.id,
      },
    }
  }
  return false
}

// export const canPublish: FieldAccess<User> = ({ req: { user } }) => {
//   if (!user) return false
//   if (user.roles.includes('admin')) return true
//   if (user.roles.includes('editor')) {
//     return {
//       id: {
//         equals: user.id,
//       },
//     }
//   }
//   return false
// }
