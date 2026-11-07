import {Alert, Button, Chip, MenuItem, Stack, Table, TableBody, TableCell, TableHead, TableRow, TextField, Typography} from "@mui/material"
import type {FloorPlan} from "../model/FloorPlan.ts"
import type {Load} from "../model/Load.ts"
import {deckHighlights, findingRoleColors, findingRoleLabels, mainRole} from "../model/deck.ts"
import {useLoadCheckReport} from "../hooks/load.ts"
import {canChangeLoad} from "../model/loadingWindow.ts"
import {roleRequiredReason} from "../model/roleActions.ts"
import {usePlaceUld} from "../hooks/usePlaceUld.ts"
import {useSecurity} from "../hooks/useSecurity.ts"
import {useUnplaceUld} from "../hooks/useUnplaceUld.ts"

interface UldListProps {
    load: Load
    floorPlan: FloorPlan
    selectedPosition: string | null
    onSelect: (position: string) => void
    uldToPlace: string | null
    onPick: (uldCode: string | null) => void
}

export function UldList({load, floorPlan, selectedPosition, onSelect, uldToPlace, onPick}: UldListProps) {
    const {flightNumber, scheduledDepartureDate, departureAirport, ulds} = load
    const {placeUld, isPending: isPlacing, errorMessage: placeError, reset: resetPlace} = usePlaceUld(flightNumber, scheduledDepartureDate, departureAirport)
    const {unplaceUld, isPending: isRemoving, errorMessage: removeError, reset: resetRemove} = useUnplaceUld(flightNumber, scheduledDepartureDate, departureAirport)

    const {hasRole} = useSecurity()
    const {report} = useLoadCheckReport(load)

    if (ulds.length === 0) {
        return <Typography color="text.secondary">No ULDs are booked on this flight yet.</Typography>
    }

    const placed = ulds.filter(uld => uld.position !== null).length
    const roleReason = roleRequiredReason(hasRole, "load_planner", "place ULDs")
    const canChange = canChangeLoad(load) && roleReason === null
    const isBusy = isPlacing || isRemoving
    const highlights = deckHighlights(report)
    const freePositions = (uldCode: string) => floorPlan.positions.filter(position => !ulds.some(uld => uld.code !== uldCode && uld.position === position.code))

    function handleRowClick(uldCode: string, position: string | null) {
        if (position !== null) {
            onSelect(position)
        } else if (canChange) {
            onPick(uldToPlace === uldCode ? null : uldCode)
        }
    }

    function handlePlace(uldCode: string, position: string) {
        resetRemove()
        placeUld({uldCode, position})
    }

    function handleRemove(uldCode: string) {
        resetPlace()
        unplaceUld(uldCode)
    }

    return (
        <>
            <Typography variant="body2" color="text.secondary" gutterBottom>
                {ulds.length} booked, {placed} placed, {ulds.length - placed} not placed
            </Typography>
            {canChange && placed < ulds.length && (
                <Typography variant="body2" color="text.secondary" gutterBottom>
                    Click a ULD that is not placed yet, then click a free position on the deck. You can also pick a position from the list.
                </Typography>
            )}
            {!canChange && (
                <Typography variant="body2" color="text.secondary" gutterBottom>
                    {roleReason ?? "ULDs can only be placed while the loading window is open and the load is not final."}
                </Typography>
            )}
            {(placeError ?? removeError) && <Alert severity="error" sx={{mb: 1}}>{placeError ?? removeError}</Alert>}
            <Table size="small" sx={{tableLayout: "fixed"}}>
                <TableHead>
                    <TableRow>
                        <TableCell sx={{width: "25%"}}>ULD</TableCell>
                        <TableCell sx={{width: "20%"}}>Weight</TableCell>
                        <TableCell sx={{width: "20%"}}>Destination</TableCell>
                        <TableCell sx={{width: "20%"}}>Position</TableCell>
                        <TableCell sx={{width: "15%"}}/>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {ulds.map(uld => {
                        const role = uld.position === null ? null : mainRole(highlights.get(uld.position))
                        return (
                        <TableRow key={uld.code} hover={uld.position !== null || canChange}
                                  selected={uld.position === null ? uld.code === uldToPlace : uld.position === selectedPosition}
                                  onClick={() => handleRowClick(uld.code, uld.position)}
                                  sx={{cursor: uld.position !== null || canChange ? "pointer" : "default"}}>
                            <TableCell>
                                <Stack direction="row" spacing={1} useFlexGap sx={{alignItems: "center", flexWrap: "wrap"}}>
                                    <span>{uld.code}</span>
                                    {role && <Chip size="small" color={findingRoleColors[role]} label={findingRoleLabels[role]}/>}
                                </Stack>
                            </TableCell>
                            <TableCell>{uld.weight} {uld.weightUnit}</TableCell>
                            <TableCell>{uld.destination}</TableCell>
                            <TableCell onClick={event => event.stopPropagation()}>
                                <TextField select size="small" sx={{width: 150}} disabled={!canChange || isBusy}
                                           value={uld.position ?? ""}
                                           onChange={event => handlePlace(uld.code, event.target.value)}
                                           slotProps={{select: {displayEmpty: true}}}>
                                    <MenuItem value="" disabled>Not placed</MenuItem>
                                    {freePositions(uld.code).map(position => (
                                        <MenuItem key={position.code} value={position.code}>{position.code}</MenuItem>
                                    ))}
                                </TextField>
                            </TableCell>
                            <TableCell onClick={event => event.stopPropagation()}>
                                {uld.position !== null && (
                                    <Button size="small" disabled={!canChange || isBusy} onClick={() => handleRemove(uld.code)}>
                                        Remove
                                    </Button>
                                )}
                            </TableCell>
                        </TableRow>
                        )
                    })}
                </TableBody>
            </Table>
        </>
    )
}
