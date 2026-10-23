import {useMutation, useQueryClient} from "@tanstack/react-query"
import {correctDelay} from "../services/flightService.ts"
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
    } = useMutation({
        mutationFn: ({delayId, correction}: CorrectDelayRequest) =>
            correctDelay(flightNumber, date, departureAirport, delayId, correction),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["flights"]}),
    })

    return {
        isPending,
        isError,
        correctDelay: mutate,
    }
}
