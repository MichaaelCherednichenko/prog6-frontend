import {Chip} from "@mui/material"
import type {FlightStatus} from "../model/Flight.ts"

interface StateBadgeProps {
    status: FlightStatus
}

export function StateBadge({status}: StateBadgeProps) {
    const color = status === "SCHEDULED" ? "default" : status === "DEPARTED" ? "warning" : "success"

    return <Chip size="small" label={status} color={color}/>
}
