import {useMutation, useQueryClient} from "@tanstack/react-query"
import {registerDelay} from "../services/flightService.ts"
import {errorMessageOf} from "../services/apiError.ts"
import type {NewDelay} from "../model/Delay.ts"

export function useRegisterDelay(flightNumber: string, date: string, departureAirport: string) {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
        error,
        reset,
    } = useMutation({
        mutationFn: (newDelay: NewDelay) => registerDelay(flightNumber, date, departureAirport, newDelay),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["flights"]}),
    })

    return {
        isPending,
        errorMessage: isError ? errorMessageOf(error, "The delay could not be registered") : null,
        reset,
        registerDelay: mutate,
    }
}
