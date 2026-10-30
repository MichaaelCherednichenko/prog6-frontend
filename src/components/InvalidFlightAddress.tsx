import {Link} from "react-router"
import {Alert, Box, Button} from "@mui/material"

export function InvalidFlightAddress() {
    return (
        <Box sx={{p: 2, maxWidth: 720}}>
            <Alert
                severity="error"
                action={<Button color="inherit" size="small" component={Link} to="/flights">Flights</Button>}
            >
                This address does not point to a flight.
            </Alert>
        </Box>
    )
}
