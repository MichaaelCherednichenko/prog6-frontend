import {useState} from "react"
import {useSearchParams} from "react-router"
import {Stack, Typography} from "@mui/material"
import {useFlights} from "../hooks/flights.ts"
import type {FlightFilter} from "../model/FlightFilter.ts"
import {dateParamSchema, flightStatusSchema} from "../model/schemas.ts"
import {FlightCard} from "../components/FlightCard.tsx"
import {FlightFilters} from "../components/FlightFilters.tsx"
import {LoadError} from "../components/LoadError.tsx"

function today() {
    return new Date().toLocaleDateString("sv-SE")
}

function filterOf(searchParams: URLSearchParams): FlightFilter {
    const hasSelection = searchParams.size > 0
    const date = dateParamSchema.safeParse(searchParams.get("date"))
    const status = flightStatusSchema.safeParse(searchParams.get("status"))
    return {
        flightNumber: searchParams.get("flightNumber") ?? "",
        date: date.success ? date.data : hasSelection && !searchParams.has("date") ? "" : today(),
        departureAirport: searchParams.get("departureAirport") ?? "",
        arrivalAirport: searchParams.get("arrivalAirport") ?? "",
        status: status.success ? status.data : "",
    }
}

export function FlightListPage() {
    const [searchParams, setSearchParams] = useSearchParams()
    const filter = filterOf(searchParams)
    const {isLoading, isError, flights, refetch} = useFlights(filter)
    const [shownFlight, setShownFlight] = useState<string | null>(null)

    function handleSearch(newFilter: FlightFilter) {
        setSearchParams(Object.fromEntries(Object.entries(newFilter).filter(([, value]) => value !== "")))
    }

    return (
        <Stack spacing={2} sx={{p: 2, maxWidth: 960}}>
            <FlightFilters key={searchParams.toString()} filter={filter} onSearch={handleSearch}/>
            {isLoading && <div>Loading flights...</div>}
            {isError && <LoadError message="Flights could not be loaded" onRetry={() => refetch()}/>}
            {flights && flights.length === 0 &&
                <Typography>No flights match the current selection</Typography>}
            {flights?.map(flight => {
                const key = `${flight.flightNumber}-${flight.scheduledDepartureDate}-${flight.departureAirport}`
                return (
                    <FlightCard
                        key={key}
                        flight={flight}
                        showDelays={shownFlight === key}
                        onShowDelays={() => setShownFlight(key)}
                    />
                )
            })}
        </Stack>
    )
}
