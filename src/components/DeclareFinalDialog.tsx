import {Alert, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Stack, Typography} from "@mui/material"
import {useDeclareFinal} from "../hooks/useDeclareFinal.ts"
import type {CheckResult} from "../model/CheckReport.ts"
import type {Load} from "../model/Load.ts"

interface DeclareFinalDialogProps {
    load: Load
    warnings: CheckResult[]
    isOpen: boolean
    onClose: () => void
}

export function DeclareFinalDialog({load, warnings, isOpen, onClose}: DeclareFinalDialogProps) {
    const {isPending, errorMessage, reset, declareFinal} = useDeclareFinal(load.flightNumber, load.scheduledDepartureDate, load.departureAirport)

    function handleDeclare() {
        declareFinal(warnings.map(warning => warning.name), {onSuccess: onClose})
    }

    function handleClose() {
        reset()
        onClose()
    }

    return (
        <Dialog open={isOpen} onClose={handleClose}>
            <DialogTitle>Declare load final</DialogTitle>
            <DialogContent>
                <DialogContentText>
                    Declare the load of {load.flightNumber} on {load.scheduledDepartureDate} final? After this it can no longer be changed.
                </DialogContentText>
                {warnings.length > 0 && (
                    <Stack spacing={1} sx={{mt: 2}}>
                        <Typography sx={{fontWeight: "bold"}}>These warnings remain. By continuing you confirm them:</Typography>
                        {warnings.map(warning => (
                            <Typography key={warning.name} variant="body2">
                                {warning.name}: {warning.failureReason}
                            </Typography>
                        ))}
                    </Stack>
                )}
                {errorMessage && <Alert severity="error" sx={{mt: 2}}>{errorMessage}</Alert>}
            </DialogContent>
            <DialogActions>
                <Button onClick={handleClose}>Cancel</Button>
                <Button color="primary" disabled={isPending} onClick={handleDeclare}>
                    {errorMessage ? "Try again" : "Declare final"}
                </Button>
            </DialogActions>
        </Dialog>
    )
}
