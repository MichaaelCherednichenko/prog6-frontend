import {useMutation, useQueryClient} from "@tanstack/react-query"
import {placeUld} from "../services/loadService.ts"
import {errorMessageOf} from "../services/apiError.ts"

interface PlaceUldRequest {
    uldCode: string
    position: string
}

export function usePlaceUld(flightNumber: string, date: string, departureAirport: string) {
    const queryClient = useQueryClient()
    const {
        mutate,
        isPending,
        isError,
        error,
        reset,
    } = useMutation({
        mutationFn: ({uldCode, position}: PlaceUldRequest) =>
            placeUld(flightNumber, date, departureAirport, uldCode, position),
        onSuccess: () => queryClient.invalidateQueries({queryKey: ["flights"]}),
    })

    return {
        isPending,
        errorMessage: isError ? errorMessageOf(error, "The ULD could not be placed") : null,
        reset,
        placeUld: mutate,
    }
}
