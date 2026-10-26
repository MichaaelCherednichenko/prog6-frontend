import {Dialog} from "@mui/material"
import {useRecordDeparture} from "../hooks/useRecordDeparture.ts"
import {ActualTimeForm} from "./ActualTimeForm.tsx"
import type {ActualTimeFormData, Flight} from "../model/Flight.ts"
import {toUtcInstant} from "../model/TimeZone.ts"

interface RecordDepartureDialogProps {
    flight: Flight
    isOpen: boolean
    onClose: () => void
}

export function RecordDepartureDialog({flight, isOpen, onClose}: RecordDepartureDialogProps) {
    const {isPending, errorMessage, reset, recordDeparture} = useRecordDeparture(flight.flightNumber, flight.scheduledDepartureDate, flight.departureAirport)

    function handleSubmit(data: ActualTimeFormData) {
        recordDeparture(toUtcInstant(data.time), {onSuccess: onClose})
    }

    function handleClose() {
        reset()
        onClose()
    }

    return (
        <Dialog open={isOpen} onClose={handleClose}>
            <ActualTimeForm label="Actual departure time" onSubmit={handleSubmit} isPending={isPending} errorMessage={errorMessage}/>
        </Dialog>
    )
}
