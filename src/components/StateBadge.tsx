import {Chip} from "@mui/material"
import type {FlightStatus} from "../model/Flight.ts"

interface StateBadgeProps {
    status: FlightStatus
}

const labels: Record<FlightStatus, string> = {
    SCHEDULED: "Scheduled",
    DEPARTED: "Departed",
    LANDED: "Landed",
}

export function StateBadge({status}: StateBadgeProps) {
    const color = status === "SCHEDULED" ? "default" : status === "DEPARTED" ? "warning" : "success"

    return <Chip size="small" label={labels[status]} color={color}/>
}
