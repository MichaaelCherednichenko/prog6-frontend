import {Stack, Typography} from "@mui/material"
import type {Delay} from "../model/Delay.ts"

interface DelayListProps {
    delays: Delay[]
}

export function DelayList({delays}: DelayListProps) {
    if (delays.length === 0) {
        return <Typography variant="body2">No delays registered</Typography>
    }

    return (
        <Stack spacing={0.5}>
            {delays.map(delay =>
                <Typography key={delay.id} variant="body2">
                    {delay.side}: {delay.minutes} min, {delay.code} - {delay.description}
                </Typography>
            )}
        </Stack>
    )
}
