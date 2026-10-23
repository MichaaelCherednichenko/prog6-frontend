import {useMutation, useQueryClient} from "@tanstack/react-query"
import {removeDelay} from "../services/flightService.ts"

export function useRemoveDelay(flightNumber: string, date: string, departureAirport: string) {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
    } = useMutation({
        mutationFn: (delayId: string) => removeDelay(flightNumber, date, departureAirport, delayId),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["flights"]}),
    })

    return {
        isPending,
        isError,
        removeDelay: mutate,
    }
}
