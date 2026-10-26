import {Dialog} from "@mui/material"
import {useRecordArrival} from "../hooks/useRecordArrival.ts"
import {ActualTimeForm} from "./ActualTimeForm.tsx"
import type {ActualTimeFormData, Flight} from "../model/Flight.ts"
import {toUtcInstant} from "../model/TimeZone.ts"

interface RecordArrivalDialogProps {
    flight: Flight
    isOpen: boolean
    onClose: () => void
}

export function RecordArrivalDialog({flight, isOpen, onClose}: RecordArrivalDialogProps) {
    const {isPending, errorMessage, reset, recordArrival} = useRecordArrival(flight.flightNumber, flight.scheduledDepartureDate, flight.departureAirport)

    function handleSubmit(data: ActualTimeFormData) {
        recordArrival(toUtcInstant(data.time), {onSuccess: onClose})
    }

    function handleClose() {
        reset()
        onClose()
    }

    return (
        <Dialog open={isOpen} onClose={handleClose}>
            <ActualTimeForm label="Actual arrival time" onSubmit={handleSubmit} isPending={isPending} errorMessage={errorMessage}/>
        </Dialog>
    )
}
