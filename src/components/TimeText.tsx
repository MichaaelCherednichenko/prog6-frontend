import {Typography} from "@mui/material"
import {formatInstant} from "../model/timeFormat.ts"

interface TimeTextProps {
    label: string
    instant: string
    strikeThrough?: boolean
    highlight?: boolean
}

export function TimeText({label, instant, strikeThrough, highlight}: TimeTextProps) {
    return (
        <Typography
            variant="body2"
            sx={{
                textDecoration: strikeThrough ? "line-through" : "none",
                color: highlight ? "warning.main" : "text.primary",
            }}
        >
            {label}: {formatInstant(instant)}
        </Typography>
    )
}
