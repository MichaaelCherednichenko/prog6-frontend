import {keepPreviousData, useQuery, useSuspenseQuery} from "@tanstack/react-query"
import type {FlightFilter} from "../model/FlightFilter.ts"
import {getFlight, getFlights} from "../services/flightService.ts"

export function useFlights(filter: FlightFilter) {
    const {isLoading, isError, data: flights, refetch} = useQuery({
        queryKey: ["flights", filter],
        queryFn: () => getFlights(filter),
        placeholderData: keepPreviousData,
    })

    return {
        isLoading,
        isError,
        flights,
        refetch,
    }
}

export function useFlight(flightNumber: string, date: string, departureAirport: string) {
    const {data: flight} = useSuspenseQuery({
        queryKey: ["flights", flightNumber, date, departureAirport],
        queryFn: () => getFlight(flightNumber, date, departureAirport),
    })

    return {flight}
}
