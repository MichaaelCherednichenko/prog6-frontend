import {Alert, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle} from "@mui/material"
import {useRemoveDelay} from "../hooks/useRemoveDelay.ts"
import type {Flight} from "../model/Flight.ts"
import type {Delay} from "../model/Delay.ts"

interface RemoveDelayDialogProps {
    flight: Flight
    delay: Delay | null
    onClose: () => void
}

export function RemoveDelayDialog({flight, delay, onClose}: RemoveDelayDialogProps) {
    const {isPending, errorMessage, reset, removeDelay} = useRemoveDelay(flight.flightNumber, flight.scheduledDepartureDate, flight.departureAirport)

    function handleRemove() {
        if (delay === null) {
            return
        }
        removeDelay(delay.id, {onSuccess: onClose})
    }

    function handleClose() {
        reset()
        onClose()
    }

    return (
        <Dialog open={delay !== null} onClose={handleClose}>
            <DialogTitle>Remove delay</DialogTitle>
            <DialogContent>
                <DialogContentText>
                    {delay && `Remove the ${delay.side.toLowerCase()} delay of ${delay.minutes} minutes (${delay.description})?`}
                </DialogContentText>
                {errorMessage && <Alert severity="error" sx={{mt: 2}}>{errorMessage}</Alert>}
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose}>Cancel</Button>
                <Button color="error" disabled={isPending} onClick={handleRemove}>
                    {errorMessage ? "Try again" : "Remove"}
                </Button>
            </DialogActions>
        </Dialog>
    )
}
