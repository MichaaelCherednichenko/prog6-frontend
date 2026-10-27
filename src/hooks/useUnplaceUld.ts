import {useMutation, useQueryClient} from "@tanstack/react-query"
import {unplaceUld} from "../services/loadService.ts"
import {errorMessageOf} from "../services/apiError.ts"

export function useUnplaceUld(flightNumber: string, date: string, departureAirport: string) {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
        error,
        reset,
    } = useMutation({
        mutationFn: (uldCode: string) => unplaceUld(flightNumber, date, departureAirport, uldCode),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["flights"]}),
    })

    return {
        isPending,
        errorMessage: isError ? errorMessageOf(error, "The ULD could not be removed from its position") : null,
        reset,
        unplaceUld: mutate,
    }
}
