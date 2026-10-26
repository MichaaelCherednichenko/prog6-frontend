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
    const {isPending, errorMessage, reset, registerDelay} = useRegisterDelay(flight.flightNumber, flight.scheduledDepartureDate, flight.departureAirport)

    function handleSubmit(delay: DelayFormData) {
        registerDelay(delay, {onSuccess: onClose})
    }

    function handleClose() {
        reset()
        onClose()
    }

    return (
        <Dialog open={isOpen} onClose={handleClose}>
            <DelayForm flight={flight} onSubmit={handleSubmit} isPending={isPending} errorMessage={errorMessage}/>
        </Dialog>
    )
}
