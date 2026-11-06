import {Suspense, useState} from "react"
import {Link, useParams} from "react-router"
import {QueryErrorResetBoundary} from "@tanstack/react-query"
import {ErrorBoundary} from "react-error-boundary"
import {Box, Button, Card, CardContent, Chip, CircularProgress, Stack, Typography} from "@mui/material"
import {useFloorPlan, useLoad, useLoadCheckReport} from "../hooks/load.ts"
import {flightParamsSchema} from "../model/schemas.ts"
import {FloorPlanView} from "../components/FloorPlanView.tsx"
import {InvalidFlightAddress} from "../components/InvalidFlightAddress.tsx"
import {LoadError} from "../components/LoadError.tsx"
import {LoadChecks} from "../components/LoadChecks.tsx"
import {LoadingWindowStatus} from "../components/LoadingWindowStatus.tsx"
import {UldList} from "../components/UldList.tsx"

export function LoadPage() {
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
                        <Box sx={{p: 2, maxWidth: 960}}>
                            <LoadError message="Could not load this load." onRetry={resetErrorBoundary}/>
                        </Box>
                    )}
                >
                    <Suspense fallback={<CircularProgress/>}>
                        <LoadContent flightNumber={flightNumber} date={date} departureAirport={departureAirport}/>
                    </Suspense>
                </ErrorBoundary>
            )}
        </QueryErrorResetBoundary>
    )
}

interface LoadContentProps {
    flightNumber: string
    date: string
    departureAirport: string
}

function LoadContent({flightNumber, date, departureAirport}: LoadContentProps) {
    const {load} = useLoad(flightNumber, date, departureAirport)
    const {floorPlan} = useFloorPlan(flightNumber, date, departureAirport)
    const {report} = useLoadCheckReport(load)
    const [selectedPosition, setSelectedPosition] = useState<string | null>(null)

    function togglePosition(position: string) {
        setSelectedPosition(current => current === position ? null : position)
    }

    const placed = load.ulds.filter(uld => uld.position !== null).length
    const problems = report?.checks.filter(check => !check.passed).length ?? 0

    return (
        <Stack spacing={2} sx={{p: 2, maxWidth: 1800}}>
            <Button component={Link} to={`/flights/${flightNumber}/${date}/${departureAirport}`} sx={{alignSelf: "flex-start"}}>
                Back to flight
            </Button>
            <Stack direction="row" spacing={2} sx={{alignItems: "center"}}>
                <Typography variant="h5">Load {load.flightNumber}</Typography>
                <Typography>{load.departureAirport} - {load.arrivalAirport}</Typography>
                {load.finalised && <Chip size="small" color="success" label="FINAL"/>}
                {load.flightDeparted && <Chip size="small" color="warning" label="DEPARTED"/>}
            </Stack>
            <Typography variant="body2" color="text.secondary">
                {load.scheduledDepartureDate}, {load.aircraftType}, {load.ulds.length} booked ULDs
            </Typography>
            <Card variant="outlined">
                <CardContent>
                    <Typography variant="subtitle1" gutterBottom>Loading window</Typography>
                    <LoadingWindowStatus load={load}/>
                </CardContent>
            </Card>
            <Card variant="outlined">
                <CardContent>
                    <Stack direction="row" spacing={1} sx={{alignItems: "center", mb: 1}}>
                        <Typography variant="subtitle1">Main deck</Typography>
                        <Chip size="small" variant="outlined" label={`${placed} of ${load.ulds.length} placed`}/>
                        {report && (
                            <Chip size="small" color={problems === 0 ? "success" : report.allHardChecksPassed ? "warning" : "error"}
                                  label={problems === 0 ? "All checks passed" : `${problems} check${problems === 1 ? "" : "s"} not passed`}/>
                        )}
                    </Stack>
                    <FloorPlanView floorPlan={floorPlan} load={load} report={report}
                                   selectedPosition={selectedPosition} onToggle={togglePosition}/>
                </CardContent>
            </Card>
            <Stack direction={{xs: "column", lg: "row"}} spacing={2} sx={{alignItems: "flex-start"}}>
                <Card variant="outlined" sx={{flex: 3, width: "100%"}}>
                    <CardContent>
                        <Typography variant="subtitle1" gutterBottom>Booked ULDs</Typography>
                        <UldList load={load} floorPlan={floorPlan}
                                 selectedPosition={selectedPosition} onSelect={setSelectedPosition}/>
                    </CardContent>
                </Card>
                <Card variant="outlined" sx={{flex: 2, width: "100%"}}>
                    <CardContent>
                        <Typography variant="subtitle1" gutterBottom>Checks</Typography>
                        <LoadChecks load={load} selectedPosition={selectedPosition} onToggle={togglePosition}/>
                    </CardContent>
                </Card>
            </Stack>
        </Stack>
    )
}
