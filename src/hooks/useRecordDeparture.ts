import {useMutation, useQueryClient} from "@tanstack/react-query"
import {recordDeparture} from "../services/flightService.ts"

export function useRecordDeparture(flightNumber: string, date: string, departureAirport: string) {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
    } = useMutation({
        mutationFn: (time: string) => recordDeparture(flightNumber, date, departureAirport, time),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["flights"]}),
    })

    return {
        isPending,
        isError,
        recordDeparture: mutate,
    }
}
