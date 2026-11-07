import {Button, Stack, Typography} from "@mui/material"
import type {Delay} from "../model/Delay.ts"

interface DelayListProps {
    delays: Delay[]
    onEdit?: (delay: Delay) => void
    onRemove?: (delay: Delay) => void
    unavailableReason?: (delay: Delay) => string | null
}

export function DelayList({delays, onEdit, onRemove, unavailableReason}: DelayListProps) {
    if (delays.length === 0) {
        return <Typography variant="body2" color="text.secondary">No delays registered</Typography>
    }

    return (
        <Stack spacing={0.5}>
            {delays.map(delay => {
                const reason = unavailableReason ? unavailableReason(delay) : null
                return (
                    <Stack key={delay.id}>
                        <Stack direction="row" spacing={1} sx={{alignItems: "center"}}>
                            <Typography variant="body2" sx={{flexGrow: 1}}>
                                {delay.side === "DEPARTURE" ? "Departure" : "Arrival"} delay of {delay.minutes} min, code {delay.code}: {delay.description}
                            </Typography>
                            {onEdit && <Button size="small" disabled={!!reason} onClick={() => onEdit(delay)}>Edit</Button>}
                            {onRemove &&
                                <Button size="small" color="error" disabled={!!reason} onClick={() => onRemove(delay)}>
                                    Remove
                                </Button>}
                        </Stack>
                        {reason && <Typography variant="caption" color="text.secondary">{reason}</Typography>}
                    </Stack>
                )
            })}
        </Stack>
    )
}
