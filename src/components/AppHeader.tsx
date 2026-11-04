import {Link} from "react-router"
import {Box, Button, Chip, Typography, useColorScheme} from "@mui/material"
import {useSecurity} from "../hooks/useSecurity.ts"
import {BRUSSELS_TIME_ZONE} from "../model/TimeZone.ts"
import {roleLabels, roles} from "../model/User.ts"

export function AppHeader() {
    const {isInitialised, isAuthenticated, loggedInUser, hasRole, login, logout} = useSecurity()
    const {colorScheme, setMode} = useColorScheme()

    return (
        <Box sx={{display: "flex", alignItems: "center", gap: 2, p: 2, borderBottom: 1, borderColor: "divider"}}>
            <Typography variant="h6" component={Link} to="/flights" sx={{color: "inherit", textDecoration: "none"}}>
                Air freight
            </Typography>
            <Box sx={{flexGrow: 1}}/>
            <Typography variant="body2">Times shown in: Brussels time ({BRUSSELS_TIME_ZONE})</Typography>
            <Button onClick={() => setMode(colorScheme === "dark" ? "light" : "dark")}>
                Toggle theme
            </Button>
            {!isInitialised
                ? <Typography variant="body2">Checking login...</Typography>
                : isAuthenticated
                    ? <>
                        <Typography variant="body2">{loggedInUser?.name}</Typography>
                        {roles.filter(hasRole).map(role => <Chip key={role} size="small" label={roleLabels[role]}/>)}
                        <Button onClick={logout}>Log out</Button>
                    </>
                    : <Button onClick={login}>Log in</Button>}
        </Box>
    )
}
