import {Chip, Stack} from "@mui/material"
import {TimeText} from "./TimeText.tsx"
import type {Load} from "../model/Load.ts"
import {loadingWindowStatus} from "../model/loadingWindow.ts"

interface LoadingWindowStatusProps {
    load: Load
}

const labels = {
    NOT_OPEN_YET: "Loading window not open yet",
    OPEN: "Loading window open",
    CLOSED: "Loading window closed",
}

export function LoadingWindowStatus({load}: LoadingWindowStatusProps) {
    const status = loadingWindowStatus(load)

    return (
        <Stack spacing={0.5}>
            <Chip size="small" label={labels[status]} color={status === "OPEN" ? "success" : "default"}
                  sx={{alignSelf: "flex-start"}}/>
            <TimeText label="Window opens" instant={load.loadingWindowOpens}/>
            <TimeText label="Window closes" instant={load.loadingWindowCloses}/>
        </Stack>
    )
}
