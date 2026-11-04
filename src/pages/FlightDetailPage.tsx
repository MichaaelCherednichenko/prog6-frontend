import {Suspense, useState} from "react"
import {Link, useParams} from "react-router"
import {QueryErrorResetBoundary} from "@tanstack/react-query"
import {ErrorBoundary} from "react-error-boundary"
import {Box, Button, Card, CardContent, CircularProgress, Stack, Typography} from "@mui/material"
import {useFlight} from "../hooks/flights.ts"
import {useSecurity} from "../hooks/useSecurity.ts"
import {flightParamsSchema} from "../model/schemas.ts"
import {FlightLoad} from "../components/FlightLoad.tsx"
import {InvalidFlightAddress} from "../components/InvalidFlightAddress.tsx"
import {LoadError} from "../components/LoadError.tsx"
import {StateBadge} from "../components/StateBadge.tsx"
import {FlightSchedule} from "../components/FlightSchedule.tsx"
import {DelayList} from "../components/DelayList.tsx"
import {DelayDialog} from "../components/DelayDialog.tsx"
import {DelayCorrectionDialog} from "../components/DelayCorrectionDialog.tsx"
import {RemoveDelayDialog} from "../components/RemoveDelayDialog.tsx"
import {RecordDepartureDialog} from "../components/RecordDepartureDialog.tsx"
import {RecordArrivalDialog} from "../components/RecordArrivalDialog.tsx"
import type {Delay} from "../model/Delay.ts"
import {roleRequiredReason} from "../model/roleActions.ts"
import {
    arrivalUnavailableReason,
    delayUnavailableReason,
    departureUnavailableReason,
    registerDelayUnavailableReason,
} from "../model/flightActions.ts"

export function FlightDetailPage() {
    const params = flightParamsSchema.safeParse(useParams())
    if (!params.success) {
        return <InvalidFlightAddress/>
    }
    const {flightNumber, date, departureAirport} = params.data

    return (
        <QueryErrorResetBoundary>
            {({reset}) => (
                <ErrorBoundary
                    onReset={reset}
                    fallbackRender={({resetErrorBoundary}) => (
                        <Box sx={{p: 2, maxWidth: 720}}>
                            <LoadError message="Could not load this flight." onRetry={resetErrorBoundary}/>
                        </Box>
                    )}
                >
                    <Suspense fallback={<CircularProgress/>}>
                        <FlightDetailContent flightNumber={flightNumber} date={date} departureAirport={departureAirport}/>
                    </Suspense>
                </ErrorBoundary>
            )}
        </QueryErrorResetBoundary>
    )
}

interface FlightDetailContentProps {
    flightNumber: string
    date: string
    departureAirport: string
}

function FlightDetailContent({flightNumber, date, departureAirport}: FlightDetailContentProps) {
    const {flight} = useFlight(flightNumber, date, departureAirport)
    const [isDialogOpen, setDialogOpen] = useState(false)
    const [isDepartureDialogOpen, setDepartureDialogOpen] = useState(false)
    const [isArrivalDialogOpen, setArrivalDialogOpen] = useState(false)
    const [delayToEdit, setDelayToEdit] = useState<Delay | null>(null)
    const [delayToRemove, setDelayToRemove] = useState<Delay | null>(null)

    const {hasRole} = useSecurity()

    const departureReason = roleRequiredReason(hasRole, "flight_planner", "record the departure") ?? departureUnavailableReason(flight)
    const arrivalReason = roleRequiredReason(hasRole, "flight_planner", "record the arrival") ?? arrivalUnavailableReason(flight)
    const registerDelayReason = roleRequiredReason(hasRole, "flight_planner", "register delays") ?? registerDelayUnavailableReason(flight)

    return (
        <Stack spacing={2} sx={{p: 2, maxWidth: 720}}>
            <Button component={Link} to="/flights" sx={{alignSelf: "flex-start"}}>Back to flights</Button>
            <Stack direction="row" spacing={2} sx={{alignItems: "center"}}>
                <Typography variant="h5">{flight.flightNumber}</Typography>
                <Typography>{flight.departureAirport} - {flight.arrivalAirport}</Typography>
                <StateBadge status={flight.status}/>
            </Stack>
            <Typography variant="body2" color="text.secondary">
                {flight.scheduledDepartureDate}, aircraft {flight.aircraftRegistration}, load {flight.loadFinal ? "final" : "not final"}
            </Typography>
            <Card variant="outlined">
                <CardContent>
                    <Stack direction="row" sx={{justifyContent: "space-between", alignItems: "center"}}>
                        <Typography variant="subtitle1" gutterBottom>Schedule</Typography>
                        <Stack direction="row" spacing={1}>
                            <Button
                                variant="outlined"
                                size="small"
                                disabled={!!departureReason}
                                onClick={() => setDepartureDialogOpen(true)}
                            >
                                Record departure
                            </Button>
                            <Button
                                variant="outlined"
                                size="small"
                                disabled={!!arrivalReason}
                                onClick={() => setArrivalDialogOpen(true)}
                            >
                                Record arrival
                            </Button>
                        </Stack>
                    </Stack>
                    <FlightSchedule flight={flight}/>
                    <Stack sx={{mt: 1}}>
                        {departureReason && <Typography variant="caption" color="text.secondary">{departureReason}</Typography>}
                        {arrivalReason && <Typography variant="caption" color="text.secondary">{arrivalReason}</Typography>}
                    </Stack>
                </CardContent>
            </Card>
            <Card variant="outlined">
                <CardContent>
                    <Stack direction="row" sx={{justifyContent: "space-between", alignItems: "center"}}>
                        <Typography variant="subtitle1" gutterBottom>Delays</Typography>
                        <Button
                            variant="contained"
                            size="small"
                            disabled={!!registerDelayReason}
                            onClick={() => setDialogOpen(true)}
                        >
                            Register delay
                        </Button>
                    </Stack>
                    {registerDelayReason &&
                        <Typography variant="caption" color="text.secondary" sx={{display: "block", mb: 1}}>
                            {registerDelayReason}
                        </Typography>}
                    <DelayList
                        delays={flight.delays}
                        onEdit={setDelayToEdit}
                        onRemove={setDelayToRemove}
                        unavailableReason={delay => roleRequiredReason(hasRole, "flight_planner", "change delays") ?? delayUnavailableReason(flight, delay.side)}
                    />
                </CardContent>
            </Card>
            <Card variant="outlined">
                <CardContent>
                    <Typography variant="subtitle1" gutterBottom>Load</Typography>
                    <FlightLoad flightNumber={flightNumber} date={date} departureAirport={departureAirport}/>
                </CardContent>
            </Card>
            <DelayDialog flight={flight} isOpen={isDialogOpen} onClose={() => setDialogOpen(false)}/>
            <RecordDepartureDialog flight={flight} isOpen={isDepartureDialogOpen} onClose={() => setDepartureDialogOpen(false)}/>
            <RecordArrivalDialog flight={flight} isOpen={isArrivalDialogOpen} onClose={() => setArrivalDialogOpen(false)}/>
            <DelayCorrectionDialog flight={flight} delay={delayToEdit} onClose={() => setDelayToEdit(null)}/>
            <RemoveDelayDialog flight={flight} delay={delayToRemove} onClose={() => setDelayToRemove(null)}/>
        </Stack>
    )
}
