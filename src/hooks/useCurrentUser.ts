import {useContext} from "react"
import {CurrentUserContext} from "../context/CurrentUserContext.ts"

export function useCurrentUser() {
    const context = useContext(CurrentUserContext)
    if (!context) {
        throw new Error("useCurrentUser needs a CurrentUserProvider above it")
    }
    return context
}
