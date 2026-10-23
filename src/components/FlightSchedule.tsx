import {Stack} from "@mui/material"
import type {Flight} from "../model/Flight.ts"
import {TimeText} from "./TimeText.tsx"

interface FlightScheduleProps {
    flight: Flight
}

export function FlightSchedule({flight}: FlightScheduleProps) {
    const departureChanged = flight.estimatedDeparture !== flight.scheduledDeparture
    const arrivalChanged = flight.estimatedArrival !== flight.scheduledArrival

    return (
        <Stack direction="row" spacing={4}>
            <Stack>
                <TimeText label="Departure" instant={flight.scheduledDeparture} strikeThrough={departureChanged}/>
                {departureChanged && <TimeText label="Estimated" instant={flight.estimatedDeparture} highlight/>}
                {flight.actualDeparture && <TimeText label="Actual" instant={flight.actualDeparture}/>}
            </Stack>
            <Stack>
                <TimeText label="Arrival" instant={flight.scheduledArrival} strikeThrough={arrivalChanged}/>
                {arrivalChanged && <TimeText label="Estimated" instant={flight.estimatedArrival} highlight/>}
                {flight.actualArrival && <TimeText label="Actual" instant={flight.actualArrival}/>}
            </Stack>
        </Stack>
    )
}
