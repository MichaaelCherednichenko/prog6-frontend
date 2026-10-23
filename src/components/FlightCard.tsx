import {Paper, Stack, Typography} from "@mui/material"
import type {Flight} from "../model/Flight.ts"
import {StateBadge} from "./StateBadge.tsx"
import {FlightSchedule} from "./FlightSchedule.tsx"
import {DelayList} from "./DelayList.tsx"

interface FlightCardProps {
    flight: Flight
    showDelays: boolean
    onShowDelays: () => void
}

export function FlightCard({flight, showDelays, onShowDelays}: FlightCardProps) {
    return (
        <Paper variant="outlined" sx={{p: 2, cursor: "pointer"}} onClick={onShowDelays}>
            <Stack spacing={1}>
                <Stack direction="row" spacing={2} sx={{alignItems: "center"}}>
                    <Typography variant="h6">{flight.flightNumber}</Typography>
                    <Typography>{flight.departureAirport} - {flight.arrivalAirport}</Typography>
                    <StateBadge status={flight.status}/>
                </Stack>
                <FlightSchedule flight={flight}/>
                {showDelays && <DelayList delays={flight.delays}/>}
            </Stack>
        </Paper>
    )
}
