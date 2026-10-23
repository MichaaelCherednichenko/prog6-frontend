import {Link} from "react-router"
import {Box, Typography} from "@mui/material"
import {useCurrentUser} from "../hooks/useCurrentUser.ts"
import {BRUSSELS_TIME_ZONE} from "../model/TimeZone.ts"

export function AppHeader() {
    const {user} = useCurrentUser()

    return (
        <Box sx={{display: "flex", alignItems: "center", gap: 2, p: 2, borderBottom: 1, borderColor: "divider"}}>
            <Typography variant="h6" component={Link} to="/flights" sx={{color: "inherit", textDecoration: "none"}}>
                Air freight
            </Typography>
            <Box sx={{flexGrow: 1}}/>
            <Typography variant="body2">Times shown in: Brussels time ({BRUSSELS_TIME_ZONE})</Typography>
            <Typography variant="body2">{user.name}</Typography>
        </Box>
    )
}
