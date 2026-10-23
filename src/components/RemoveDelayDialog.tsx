import {Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle} from "@mui/material"
import {useRemoveDelay} from "../hooks/useRemoveDelay.ts"
import type {Flight} from "../model/Flight.ts"
import type {Delay} from "../model/Delay.ts"

interface RemoveDelayDialogProps {
    flight: Flight
    delay: Delay | null
    onClose: () => void
}

export function RemoveDelayDialog({flight, delay, onClose}: RemoveDelayDialogProps) {
    const {isPending, isError, removeDelay} =
        useRemoveDelay(flight.flightNumber, flight.scheduledDepartureDate, flight.departureAirport)

    function handleRemove() {
        removeDelay(delay!.id)
        onClose()
    }

    if (isPending) {
        return <div>Removing delay...</div>
    }
    if (isError) {
        return <div>Error removing delay!</div>
    }

    return (
        <Dialog open={delay !== null} onClose={onClose}>
            <DialogTitle>Remove delay</DialogTitle>
            <DialogContent>
                <DialogContentText>
                    {delay && `Remove the ${delay.side.toLowerCase()} delay of ${delay.minutes} minutes (${delay.description})?`}
                </DialogContentText>
            </DialogContent>
            <DialogActions>
                <Button onClick={onClose}>Cancel</Button>
                <Button color="error" onClick={handleRemove}>Remove</Button>
            </DialogActions>
        </Dialog>
    )
}
