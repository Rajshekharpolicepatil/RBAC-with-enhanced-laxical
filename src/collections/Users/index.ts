import type { CollectionConfig } from 'payload'

import {
  authenticated,
  FieldUpdateAuthentication,
  readAndUpdateAuthentication,
  CreateAndDeleteAuthentication,
} from '../../access/authenticated'

export const Users: CollectionConfig = {
  slug: 'users',

  auth: {
    forgotPassword: {
      generateEmailHTML: (args) => {
        // Handle the case where args might be undefined
        if (!args) {
          return '<p>Error generating reset password email</p>'
        }

        const { token, user } = args

        if (!token) {
          return '<p>Error: No reset token provided</p>'
        }

        const resetPasswordURL = `${process.env.PAYLOAD_PUBLIC_NEXT_URL}/admin/reset-password?token=${token}`

        return `
        <!DOCTYPE html>
        <html>
          <head>
            <meta charset="utf-8">
          </head>
          <body>
            <h2>Hi ${user?.name || user?.email || 'there'}</h2>
            <p>Click below to reset your password.</p>
            <a href="${resetPasswordURL}">Reset Password</a>
          </body>
        </html>
      `
      },
    },
  },
  // admin: {
  //   useAsTitle: 'email',
  // },
  access: {
    admin: authenticated,
    create: CreateAndDeleteAuthentication,
    delete: CreateAndDeleteAuthentication,
    read: readAndUpdateAuthentication,
    update: readAndUpdateAuthentication,
  },
  admin: {
    defaultColumns: ['name', 'email', 'roles', 'updatedAt', 'createdAt'],
    useAsTitle: 'name',
  },
  // auth: true,
  fields: [
    {
      name: 'name',
      type: 'text',
    },
    {
      name: 'roles',
      type: 'select',
      required: true,
      saveToJWT: true,
      defaultValue: ['viewer'],
      hasMany: true,
      access: {
        create: FieldUpdateAuthentication,
        update: FieldUpdateAuthentication,
      },
      options: [
        {
          value: 'admin',
          label: 'Admin',
        },
        {
          value: 'editor',
          label: 'Editor',
        },
        {
          value: 'contributor',
          label: 'Contributor',
        },
        {
          value: 'viewer',
          label: 'Viewer',
        },
        {
          value: 'analyst',
          label: 'Analyst',
        },
      ],
    },
  ],
  timestamps: true,
}
