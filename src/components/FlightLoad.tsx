import {Suspense} from "react"
import {Link} from "react-router"
import {QueryErrorResetBoundary} from "@tanstack/react-query"
import {ErrorBoundary} from "react-error-boundary"
import {Button, Chip, CircularProgress, Stack, Table, TableBody, TableCell, TableHead, TableRow, Typography} from "@mui/material"
import {useLoad} from "../hooks/load.ts"
import {LoadError} from "./LoadError.tsx"
import {LoadingWindowStatus} from "./LoadingWindowStatus.tsx"

interface FlightLoadProps {
    flightNumber: string
    date: string
    departureAirport: string
}

export function FlightLoad({flightNumber, date, departureAirport}: FlightLoadProps) {
    return (
        <QueryErrorResetBoundary>
            {({reset}) => (
                <ErrorBoundary
                    onReset={reset}
                    fallbackRender={({resetErrorBoundary}) => (
                        <LoadError message="Could not load the load of this flight." onRetry={resetErrorBoundary}/>
                    )}
                >
                    <Suspense fallback={<CircularProgress/>}>
                        <FlightLoadContent flightNumber={flightNumber} date={date} departureAirport={departureAirport}/>
                    </Suspense>
                </ErrorBoundary>
            )}
        </QueryErrorResetBoundary>
    )
}

function FlightLoadContent({flightNumber, date, departureAirport}: FlightLoadProps) {
    const {load} = useLoad(flightNumber, date, departureAirport)
    const placed = load.ulds.filter(uld => uld.position !== null).length

    return (
        <Stack spacing={1}>
            <Stack direction="row" spacing={1} sx={{alignItems: "center"}}>
                <LoadingWindowStatus load={load}/>
                {load.finalised && <Chip size="small" color="success" label="FINAL"/>}
                {load.flightDeparted && <Chip size="small" color="warning" label="DEPARTED"/>}
            </Stack>
            <Typography variant="body2" color="text.secondary">
                {load.ulds.length} booked, {placed} placed, {load.ulds.length - placed} not placed
            </Typography>
            {load.ulds.length > 0 && (
                <Table size="small">
                    <TableHead>
                        <TableRow>
                            <TableCell>ULD</TableCell>
                            <TableCell>Weight</TableCell>
                            <TableCell>Destination</TableCell>
                            <TableCell>Position</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {load.ulds.map(uld => (
                            <TableRow key={uld.code}>
                                <TableCell>{uld.code}</TableCell>
                                <TableCell>{uld.weight} {uld.weightUnit}</TableCell>
                                <TableCell>{uld.destination}</TableCell>
                                <TableCell>{uld.position ?? "Not placed"}</TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            )}
            <Button component={Link} to="load" variant="outlined" size="small" sx={{alignSelf: "flex-start"}}>
                Open load
            </Button>
        </Stack>
    )
}
