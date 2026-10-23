import {Link} from "react-router"
import {Button, Card, CardContent, Stack, Typography} from "@mui/material"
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
        <Card
            variant="outlined"
            sx={{cursor: "pointer", borderColor: showDelays ? "primary.main" : "divider"}}
            onClick={onShowDelays}
        >
            <CardContent>
                <Stack spacing={1}>
                    <Stack direction="row" spacing={2} sx={{alignItems: "center"}}>
                        <Typography variant="h6">{flight.flightNumber}</Typography>
                        <Typography color="text.secondary">{flight.departureAirport} - {flight.arrivalAirport}</Typography>
                        <StateBadge status={flight.status}/>
                        <Button
                            component={Link}
                            to={`/flights/${flight.flightNumber}/${flight.scheduledDepartureDate}/${flight.departureAirport}`}
                            size="small"
                            sx={{marginLeft: "auto"}}>
                            Details
                        </Button>
                    </Stack>
                    <FlightSchedule flight={flight}/>
                    {showDelays && <DelayList delays={flight.delays}/>}
                </Stack>
            </CardContent>
        </Card>
    )
}
