import {useQuery, useSuspenseQuery} from "@tanstack/react-query"
import {getChecks, getFloorPlan, getLoad} from "../services/loadService.ts"
import {errorMessageOf} from "../services/apiError.ts"

export function useLoad(flightNumber: string, date: string, departureAirport: string) {
    const {data: load} = useSuspenseQuery({
        queryKey: ["flights", flightNumber, date, departureAirport, "load"],
        queryFn: () => getLoad(flightNumber, date, departureAirport),
    })

    return {load}
}

export function useFloorPlan(flightNumber: string, date: string, departureAirport: string) {
    const {data: floorPlan} = useSuspenseQuery({
        queryKey: ["flights", flightNumber, date, departureAirport, "load", "floor-plan"],
        queryFn: () => getFloorPlan(flightNumber, date, departureAirport),
    })

    return {floorPlan}
}

export function useChecks(flightNumber: string, date: string, departureAirport: string, enabled: boolean) {
    const {isLoading, isFetching, isError, error, data: report, refetch} = useQuery({
        queryKey: ["flights", flightNumber, date, departureAirport, "load", "checks"],
        queryFn: () => getChecks(flightNumber, date, departureAirport),
        enabled,
        retry: false,
    })

    return {
        isLoading,
        isFetching,
        errorMessage: isError ? errorMessageOf(error, "The checks could not be run") : null,
        report,
        runChecks: refetch,
    }
}
