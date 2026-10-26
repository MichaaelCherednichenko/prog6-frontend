import {useMutation, useQueryClient} from "@tanstack/react-query"
import {recordDeparture} from "../services/flightService.ts"
import {errorMessageOf} from "../services/apiError.ts"

export function useRecordDeparture(flightNumber: string, date: string, departureAirport: string) {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
        error,
        reset,
    } = useMutation({
        mutationFn: (time: string) => recordDeparture(flightNumber, date, departureAirport, time),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["flights"]}),
    })

    return {
        isPending,
        errorMessage: isError ? errorMessageOf(error, "The departure could not be recorded") : null,
        reset,
        recordDeparture: mutate,
    }
}
