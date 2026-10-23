import {Link, useParams} from "react-router"
import {Button, Paper, Stack, Typography} from "@mui/material"
import {useFlight} from "../hooks/flights.ts"
import {StateBadge} from "../components/StateBadge.tsx"
import {FlightSchedule} from "../components/FlightSchedule.tsx"
import {DelayList} from "../components/DelayList.tsx"

export function FlightDetailPage() {
    const {flightNumber, date, departureAirport} = useParams()
    const {flight, isLoading, isError} = useFlight(flightNumber!, date!, departureAirport!)

    if (isLoading) {
        return <div>Loading flight...</div>
    }

    if (isError || !flight) {
        return <div>Flight could not be loaded</div>
    }

    return (
        <Stack spacing={2} sx={{p: 2, maxWidth: 720}}>
            <Button component={Link} to="/flights" sx={{alignSelf: "flex-start"}}>Back to flights</Button>
            <Stack direction="row" spacing={2} sx={{alignItems: "center"}}>
                <Typography variant="h5">{flight.flightNumber}</Typography>
                <Typography>{flight.departureAirport} - {flight.arrivalAirport}</Typography>
                <StateBadge status={flight.status}/>
            </Stack>
            <Typography variant="body2">
                {flight.scheduledDepartureDate}, aircraft {flight.aircraftRegistration}, load {flight.loadFinal ? "final" : "not final"}
            </Typography>
            <Paper variant="outlined" sx={{p: 2}}>
                <Typography variant="subtitle1" gutterBottom>Schedule</Typography>
                <FlightSchedule flight={flight}/>
            </Paper>
            <Paper variant="outlined" sx={{p: 2}}>
                <Typography variant="subtitle1" gutterBottom>Delays</Typography>
                <DelayList delays={flight.delays}/>
            </Paper>
        </Stack>
    )
}
