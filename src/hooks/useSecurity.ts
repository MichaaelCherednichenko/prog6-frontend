import {useContext} from "react"
import {SecurityContext} from "../context/SecurityContext.ts"

export function useSecurity() {
    return useContext(SecurityContext)
}
