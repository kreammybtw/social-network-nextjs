import { InferInsertModel, InferSelectModel } from 'drizzle-orm'
import { users, posts, profile, sessions } from './schema'

export type User = InferSelectModel<typeof users>
export type NewUser = InferInsertModel<typeof users>

export type Post = InferSelectModel<typeof posts>
export type NewPost = InferInsertModel<typeof posts>

export type Profile = InferSelectModel<typeof profile>
export type NewProfile = InferInsertModel<typeof profile>

export type Session = InferSelectModel<typeof sessions>
export type NewSession = InferInsertModel<typeof sessions>
