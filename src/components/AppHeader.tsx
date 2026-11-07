import {Link} from "react-router"
import {AppBar, Box, Button, Chip, IconButton, Toolbar, Tooltip, Typography, useColorScheme} from "@mui/material"
import DarkModeOutlined from "@mui/icons-material/DarkModeOutlined"
import LightModeOutlined from "@mui/icons-material/LightModeOutlined"
import {useSecurity} from "../hooks/useSecurity.ts"
import {BRUSSELS_TIME_ZONE} from "../model/TimeZone.ts"
import {roleLabels, roles} from "../model/User.ts"
import {brand} from "../theme.ts"

export function AppHeader() {
    const {isInitialised, isAuthenticated, loggedInUser, hasRole, login, logout} = useSecurity()
    const {colorScheme, setMode} = useColorScheme()
    const isDark = colorScheme === "dark"

    return (
        <AppBar position="static" elevation={0} sx={{
            bgcolor: brand.ink,
            color: "#FFFFFF",
            borderBottom: `4px solid ${brand.taxiwayYellow}`,
        }}>
            <Toolbar sx={{gap: 2}}>
                <Box component={Link} to="/flights" sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.25,
                    color: "inherit",
                    textDecoration: "none",
                }}>
                    <Box sx={{width: 6, height: 26, bgcolor: brand.taxiwayYellow, borderRadius: 0.5}}/>
                    <Typography variant="h6" component="span" sx={{fontWeight: 700, lineHeight: 1}}>
                        Air freight
                    </Typography>
                </Box>
                <Box sx={{flexGrow: 1}}/>
                <Typography variant="body2" sx={{opacity: 0.8}}>
                    Times in Brussels time ({BRUSSELS_TIME_ZONE})
                </Typography>
                <Tooltip title={isDark ? "Switch to light mode" : "Switch to dark mode"}>
                    <IconButton color="inherit" aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
                                onClick={() => setMode(isDark ? "light" : "dark")}>
                        {isDark ? <LightModeOutlined/> : <DarkModeOutlined/>}
                    </IconButton>
                </Tooltip>
                {!isInitialised
                    ? <Typography variant="body2">Checking login...</Typography>
                    : isAuthenticated
                        ? <>
                            <Typography variant="body2" sx={{fontWeight: 600}}>{loggedInUser?.name}</Typography>
                            {roles.filter(hasRole).map(role => (
                                <Chip key={role} size="small" variant="outlined" label={roleLabels[role]}
                                      sx={{color: "inherit", borderColor: "rgba(255, 255, 255, 0.5)"}}/>
                            ))}
                            <Button color="inherit" variant="outlined" size="small"
                                    sx={{borderColor: "rgba(255, 255, 255, 0.5)"}} onClick={logout}>
                                Log out
                            </Button>
                        </>
                        : <Button variant="contained" size="small" onClick={login}
                                  sx={{bgcolor: brand.taxiwayYellow, color: brand.ink, "&:hover": {bgcolor: "#FFD43B"}}}>
                            Log in
                        </Button>}
            </Toolbar>
        </AppBar>
    )
}
