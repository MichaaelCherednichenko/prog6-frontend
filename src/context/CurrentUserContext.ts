import {createContext} from "react"
import type {Role, User} from "../model/User.ts"

export interface CurrentUserContextValue {
    user: User
    hasRole: (role: Role) => boolean
}

export const CurrentUserContext = createContext<CurrentUserContextValue | null>(null)
