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
    const {isPending, isError, recordDeparture} =
        useRecordDeparture(flight.flightNumber, flight.scheduledDepartureDate, flight.departureAirport)

    function handleSubmit(data: ActualTimeFormData) {
        recordDeparture(toUtcInstant(data.time))
        onClose()
    }

    if (isPending) {
        return <div>Recording departure...</div>
    }
    if (isError) {
        return <div>Error recording departure!</div>
    }

    return (
        <Dialog open={isOpen} onClose={onClose}>
            <ActualTimeForm label="Actual departure time" onSubmit={handleSubmit}/>
        </Dialog>
    )
}
