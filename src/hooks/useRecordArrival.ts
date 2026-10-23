import {useMutation, useQueryClient} from "@tanstack/react-query"
import {recordArrival} from "../services/flightService.ts"

export function useRecordArrival(flightNumber: string, date: string, departureAirport: string) {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
    } = useMutation({
        mutationFn: (time: string) => recordArrival(flightNumber, date, departureAirport, time),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["flights"]}),
    })

    return {
        isPending,
        isError,
        recordArrival: mutate,
    }
}
