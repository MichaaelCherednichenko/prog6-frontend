import {type ReactNode, useEffect} from "react"
import {Typography} from "@mui/material"
import {useSecurity} from "../hooks/useSecurity.ts"

// UX, not security: it decides what the browser shows. The backend decides what data leaves.
export function RouteGuard({children}: { children: ReactNode }) {
    const {isInitialised, isAuthenticated, login} = useSecurity()

    useEffect(() => {
        if (isInitialised && !isAuthenticated) {
            login()
        }
    }, [isInitialised, isAuthenticated, login])

    if (!isAuthenticated) {
        return (
            <Typography sx={{p: 2}} color="text.secondary">
                {isInitialised ? "Taking you to the login page..." : "Checking your session..."}
            </Typography>
        )
    }

    return children
}
