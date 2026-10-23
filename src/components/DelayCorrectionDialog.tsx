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
    const {isPending, isError, correctDelay} =
        useCorrectDelay(flight.flightNumber, flight.scheduledDepartureDate, flight.departureAirport)

    function handleSubmit(correction: DelayCorrection) {
        correctDelay({delayId: delay!.id, correction})
        onClose()
    }

    if (isPending) {
        return <div>Saving delay...</div>
    }
    if (isError) {
        return <div>Error saving delay!</div>
    }

    return (
        <Dialog open={delay !== null} onClose={onClose}>
            {delay && <DelayCorrectionForm delay={delay} onSubmit={handleSubmit}/>}
        </Dialog>
    )
}
