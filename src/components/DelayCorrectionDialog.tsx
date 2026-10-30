import {Dialog} from "@mui/material"
import {useCorrectDelay} from "../hooks/useCorrectDelay.ts"
import {DelayCorrectionForm} from "./DelayCorrectionForm.tsx"
import type {Flight} from "../model/Flight.ts"
import type {Delay, DelayCorrection} from "../model/Delay.ts"

interface DelayCorrectionDialogProps {
    flight: Flight
    delay: Delay | null
    onClose: () => void
}

export function DelayCorrectionDialog({flight, delay, onClose}: DelayCorrectionDialogProps) {
    const {isPending, errorMessage, reset, correctDelay} = useCorrectDelay(flight.flightNumber, flight.scheduledDepartureDate, flight.departureAirport)

    function handleSubmit(correction: DelayCorrection) {
        if (delay === null) {
            return
        }
        correctDelay({delayId: delay.id, correction}, {onSuccess: onClose})
    }

    function handleClose() {
        reset()
        onClose()
    }

    return (
        <Dialog open={delay !== null} onClose={handleClose}>
            {delay && <DelayCorrectionForm delay={delay} onSubmit={handleSubmit} isPending={isPending} errorMessage={errorMessage}/>}
        </Dialog>
    )
}
