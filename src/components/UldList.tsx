import {Table, TableBody, TableCell, TableHead, TableRow, Typography} from "@mui/material"
import type {Uld} from "../model/Load.ts"

interface UldListProps {
    ulds: Uld[]
}

export function UldList({ulds}: UldListProps) {
    if (ulds.length === 0) {
        return <Typography color="text.secondary">No ULDs are booked on this flight yet.</Typography>
    }

    const placed = ulds.filter(uld => uld.position !== null).length

    return (
        <>
            <Typography variant="body2" color="text.secondary" gutterBottom>
                {ulds.length} booked, {placed} placed, {ulds.length - placed} not placed
            </Typography>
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
                    {ulds.map(uld => (
                        <TableRow key={uld.code}>
                            <TableCell>{uld.code}</TableCell>
                            <TableCell>{uld.weight} {uld.weightUnit}</TableCell>
                            <TableCell>{uld.destination}</TableCell>
                            <TableCell>{uld.position ?? "Not placed"}</TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </>
    )
}
