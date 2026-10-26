import {useMutation, useQueryClient} from "@tanstack/react-query"
import {removeDelay} from "../services/flightService.ts"
import {errorMessageOf} from "../services/apiError.ts"

export function useRemoveDelay(flightNumber: string, date: string, departureAirport: string) {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
        error,
        reset,
    } = useMutation({
        mutationFn: (delayId: string) => removeDelay(flightNumber, date, departureAirport, delayId),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["flights"]}),
    })

    return {
        isPending,
        errorMessage: isError ? errorMessageOf(error, "The delay could not be removed") : null,
        reset,
        removeDelay: mutate,
    }
}
