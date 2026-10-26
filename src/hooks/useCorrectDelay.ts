import {useMutation, useQueryClient} from "@tanstack/react-query"
import {correctDelay} from "../services/flightService.ts"
import {errorMessageOf} from "../services/apiError.ts"
import type {DelayCorrection} from "../model/Delay.ts"

interface CorrectDelayRequest {
    delayId: string
    correction: DelayCorrection
}

export function useCorrectDelay(flightNumber: string, date: string, departureAirport: string) {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
        error,
        reset,
    } = useMutation({
        mutationFn: ({delayId, correction}: CorrectDelayRequest) =>
            correctDelay(flightNumber, date, departureAirport, delayId, correction),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["flights"]}),
    })

    return {
        isPending,
        errorMessage: isError ? errorMessageOf(error, "The delay could not be saved") : null,
        reset,
        correctDelay: mutate,
    }
}
