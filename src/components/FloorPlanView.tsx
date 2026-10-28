import {Box, Stack, Typography} from "@mui/material"
import type {FloorPlan, Position} from "../model/FloorPlan.ts"
import type {Uld} from "../model/Load.ts"

interface FloorPlanViewProps {
    floorPlan: FloorPlan
    ulds: Uld[]
}

interface PositionCellProps {
    position: Position
    uld: Uld | undefined
    isDoor: boolean
}

function PositionCell({position, uld, isDoor}: PositionCellProps) {
    return (
        <Box sx={{
                width: "100%",
                minWidth: 0,
                height: 52,
                border: isDoor ? 2 : 1,
                borderColor: isDoor ? "primary.main" : "divider",
                borderRadius: 1,
                bgcolor: uld ? "action.selected" : "transparent",
                p: 0.5,
            }}>
            <Typography variant="caption" color="text.secondary" sx={{display: "block"}}>
                {position.code}{isDoor && " (door)"}
            </Typography>
            {uld && <Typography variant="caption" sx={{fontWeight: "bold", display: "block", fontSize: 10.5, lineHeight: 1.2}}>{uld.code}</Typography>}
        </Box>
    )
}

export function FloorPlanView({floorPlan, ulds}: FloorPlanViewProps) {
    const uldAt = (code: string) => ulds.find(uld => uld.position === code)
    const cell = (position: Position) => (
        <PositionCell key={position.code} position={position} uld={uldAt(position.code)}
                      isDoor={position.code === floorPlan.doorPosition}/>
    )

    const nose = floorPlan.positions.filter(position => position.kind === "NOSE")
    const tail = floorPlan.positions.filter(position => position.kind === "TAIL")
    const rows = [...new Set(floorPlan.positions
        .filter(position => position.kind === "LEFT" || position.kind === "RIGHT")
        .map(position => position.code[0]))]

    return (
        <Box>
            <Stack direction="row" sx={{justifyContent: "space-between", mb: 1}}>
                <Typography variant="caption" color="text.secondary">Nose</Typography>
                <Typography variant="caption" color="text.secondary">Tail</Typography>
            </Stack>
            <Stack direction="row" spacing={0.5} sx={{alignItems: "center"}}>
                <Stack spacing={0.5} sx={{flex: 1, minWidth: 0}}>{nose.map(cell)}</Stack>
                {rows.map(row => (
                    <Stack key={row} spacing={0.5} sx={{flex: 1, minWidth: 0}}>
                        {floorPlan.positions
                            .filter(position => position.code[0] === row && position.kind === "RIGHT")
                            .map(cell)}
                        {floorPlan.positions
                            .filter(position => position.code[0] === row && position.kind === "LEFT")
                            .map(cell)}
                    </Stack>
                ))}
                <Stack spacing={0.5} sx={{flex: 1, minWidth: 0}}>{tail.map(cell)}</Stack>
            </Stack>
        </Box>
    )
}
