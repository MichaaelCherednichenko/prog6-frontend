import {useMutation, useQueryClient} from "@tanstack/react-query"
import {recordArrival} from "../services/flightService.ts"
import {errorMessageOf} from "../services/apiError.ts"

export function useRecordArrival(flightNumber: string, date: string, departureAirport: string) {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
        error,
        reset,
    } = useMutation({
        mutationFn: (time: string) => recordArrival(flightNumber, date, departureAirport, time),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["flights"]}),
    })

    return {
        isPending,
        errorMessage: isError ? errorMessageOf(error, "The arrival could not be recorded") : null,
        reset,
        recordArrival: mutate,
    }
}
