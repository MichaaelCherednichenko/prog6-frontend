import {Dialog} from "@mui/material"
import {useRegisterDelay} from "../hooks/useRegisterDelay.ts"
import {DelayForm} from "./DelayForm.tsx"
import type {Flight} from "../model/Flight.ts"
import type {DelayFormData} from "../model/Delay.ts"

interface DelayDialogProps {
    flight: Flight
    isOpen: boolean
    onClose: () => void
}

export function DelayDialog({flight, isOpen, onClose}: DelayDialogProps) {
    const {isPending, isError, registerDelay} =
        useRegisterDelay(flight.flightNumber, flight.scheduledDepartureDate, flight.departureAirport)

    function handleSubmit(delay: DelayFormData) {
        registerDelay(delay)
        onClose()
    }

    if (isPending) {
        return <div>Registering delay...</div>
    }
    if (isError) {
        return <div>Error registering delay!</div>
    }

    return (
        <Dialog open={isOpen} onClose={onClose}>
            <DelayForm flight={flight} onSubmit={handleSubmit}/>
        </Dialog>
    )
}
