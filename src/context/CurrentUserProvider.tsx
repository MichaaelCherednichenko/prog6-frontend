 import type {ReactNode} from "react"
import type {Role, User} from "../model/User.ts"
import {CurrentUserContext} from "./CurrentUserContext.ts"

const user: User = {
    name: "Dev user",
    roles: ["FLIGHT_PLANNER", "LOAD_PLANNER", "ADMIN"],
}

export function CurrentUserProvider({children}: { children: ReactNode }) {
    return (
        <CurrentUserContext.Provider value={{
            user,
            hasRole: (role: Role) => user.roles.includes(role),
        }}>
            {children}
        </CurrentUserContext.Provider>
    )
}
