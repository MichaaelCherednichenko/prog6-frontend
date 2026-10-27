import {useMutation, useQueryClient} from "@tanstack/react-query"
import {declareFinal} from "../services/loadService.ts"
import {errorMessageOf} from "../services/apiError.ts"

export function useDeclareFinal(flightNumber: string, date: string, departureAirport: string) {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
        error,
        reset,
    } = useMutation({
        mutationFn: (confirmedWarnings: string[]) =>
            declareFinal(flightNumber, date, departureAirport, confirmedWarnings),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["flights"]}),
    })

    return {
        isPending,
        errorMessage: isError ? errorMessageOf(error, "The load could not be declared final") : null,
        reset,
        declareFinal: mutate,
    }
}
