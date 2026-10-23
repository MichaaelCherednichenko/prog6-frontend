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
    const {isPending, isError, recordArrival} =
        useRecordArrival(flight.flightNumber, flight.scheduledDepartureDate, flight.departureAirport)

    function handleSubmit(data: ActualTimeFormData) {
        recordArrival(toUtcInstant(data.time))
        onClose()
    }

    if (isPending) {
        return <div>Recording arrival...</div>
    }
    if (isError) {
        return <div>Error recording arrival!</div>
    }

    return (
        <Dialog open={isOpen} onClose={onClose}>
            <ActualTimeForm label="Actual arrival time" onSubmit={handleSubmit}/>
        </Dialog>
    )
}
