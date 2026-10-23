import {Typography} from "@mui/material"
import {BRUSSELS_TIME_ZONE} from "../model/TimeZone.ts"

interface TimeTextProps {
    label: string
    instant: string
    strikeThrough?: boolean
}

const formatter = new Intl.DateTimeFormat(undefined, {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    timeZoneName: "short",
    timeZone: BRUSSELS_TIME_ZONE,
})

export function TimeText({label, instant, strikeThrough}: TimeTextProps) {
    return (
        <Typography variant="body2" sx={{textDecoration: strikeThrough ? "line-through" : "none"}}>
            {label}: {formatter.format(new Date(instant))}
        </Typography>
    )
}
