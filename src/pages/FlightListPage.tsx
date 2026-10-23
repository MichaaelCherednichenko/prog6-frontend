import {useState} from "react"
import {Stack} from "@mui/material"
import type {Flight} from "../model/Flight.ts"
import {FlightCard} from "../components/FlightCard.tsx"

// temporary test data
const flights: Flight[] = [
    {
        flightNumber: "HJ221",
        scheduledDepartureDate: "2026-10-23",
        departureAirport: "BRU",
        arrivalAirport: "JFK",
        aircraftRegistration: "SXBAA",
        scheduledDeparture: "2026-10-23T08:00:00Z",
        scheduledArrival: "2026-10-23T16:00:00Z",
        estimatedDeparture: "2026-10-23T08:45:00Z",
        estimatedArrival: "2026-10-23T16:45:00Z",
        status: "SCHEDULED",
        actualDeparture: null,
        actualArrival: null,
        loadFinal: false,
        delays: [
            {id: "d1", side: "DEPARTURE", minutes: 45, code: "93", description: "Late arrival of the aircraft"},
        ],
    },
    {
        flightNumber: "HJ305",
        scheduledDepartureDate: "2026-10-23",
        departureAirport: "BRU",
        arrivalAirport: "DXB",
        aircraftRegistration: "SXBAB",
        scheduledDeparture: "2026-10-23T10:30:00Z",
        scheduledArrival: "2026-10-23T17:30:00Z",
        estimatedDeparture: "2026-10-23T10:30:00Z",
        estimatedArrival: "2026-10-23T17:30:00Z",
        status: "SCHEDULED",
        actualDeparture: null,
        actualArrival: null,
        loadFinal: false,
        delays: [],
    },
    {
        flightNumber: "HJ418",
        scheduledDepartureDate: "2026-10-23",
        departureAirport: "LGG",
        arrivalAirport: "HKG",
        aircraftRegistration: "SXBAC",
        scheduledDeparture: "2026-10-23T06:00:00Z",
        scheduledArrival: "2026-10-23T18:00:00Z",
        estimatedDeparture: "2026-10-23T06:00:00Z",
        estimatedArrival: "2026-10-23T18:00:00Z",
        status: "DEPARTED",
        actualDeparture: "2026-10-23T06:05:00Z",
        actualArrival: null,
        loadFinal: true,
        delays: [],
    },
]

export function FlightListPage() {
    const [shownFlight, setShownFlight] = useState<string | null>(null)

    return (
        <Stack spacing={2} sx={{p: 2, maxWidth: 720}}>
            {flights.map(flight =>
                <FlightCard
                    key={`${flight.flightNumber}-${flight.scheduledDepartureDate}-${flight.departureAirport}`}
                    flight={flight}
                    showDelays={shownFlight === flight.flightNumber}
                    onShowDelays={() => setShownFlight(flight.flightNumber)}
                />
            )}
        </Stack>
    )
}
