import {useQuery, useSuspenseQuery} from "@tanstack/react-query"
import {getChecks, getFloorPlan, getLoad} from "../services/loadService.ts"
import {errorMessageOf} from "../services/apiError.ts"
import type {Load} from "../model/Load.ts"
import {canChangeLoad} from "../model/loadingWindow.ts"
import {roleRequiredReason} from "../model/roleActions.ts"
import {useSecurity} from "./useSecurity.ts"

const LOAD_REFRESH_INTERVAL = 15_000

export function useLoad(flightNumber: string, date: string, departureAirport: string) {
    const {data: load} = useSuspenseQuery({
        queryKey: ["flights", flightNumber, date, departureAirport, "load"],
        queryFn: () => getLoad(flightNumber, date, departureAirport),
        refetchInterval: LOAD_REFRESH_INTERVAL,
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
        refetchInterval: LOAD_REFRESH_INTERVAL,
    })

    return {
        isLoading,
        isFetching,
        errorMessage: isError ? errorMessageOf(error, "The checks could not be run") : null,
        report,
        runChecks: refetch,
    }
}

export function useLoadCheckReport(load: Load) {
    const {hasRole} = useSecurity()
    const roleReason = roleRequiredReason(hasRole, "load_planner", "run the checks and declare the load final")
    const enabled = canChangeLoad(load) && roleReason === null
    const checks = useChecks(load.flightNumber, load.scheduledDepartureDate, load.departureAirport, enabled)

    return {roleReason, enabled, ...checks}
}
