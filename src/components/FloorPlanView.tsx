import {Box, ButtonBase, Stack, Tooltip, Typography} from "@mui/material"
import {alpha, type SxProps, type Theme} from "@mui/material/styles"
import type {CheckReport} from "../model/CheckReport.ts"
import type {FloorPlan, Position} from "../model/FloorPlan.ts"
import type {Load, Uld} from "../model/Load.ts"
import {type CellHighlight, deckHighlights, findingRoleColors, findingRoleLabels, mainRole, sideWeightsKg} from "../model/deck.ts"

interface FloorPlanViewProps {
    floorPlan: FloorPlan
    load: Load
    report?: CheckReport
    selectedPosition: string | null
    onToggle: (position: string) => void
    uldToPlace: Uld | null
    onPlace: (position: string) => void
}

interface PositionCellProps {
    position: Position
    uld: Uld | undefined
    arrivalAirport: string
    isDoor: boolean
    highlight: CellHighlight | undefined
    isSelected: boolean
    isRelated: boolean
    isDimmed: boolean
    isTarget: boolean
    onSelect: () => void
}

function PositionCell({position, uld, arrivalAirport, isDoor, highlight, isSelected, isRelated, isDimmed, isTarget, onSelect}: PositionCellProps) {
    const role = mainRole(highlight)
    const color = role === null ? null : findingRoleColors[role]
    const continuesOnward = uld !== undefined && uld.destination !== arrivalAirport

    return (
        <Tooltip arrow disableInteractive title={
            <CellDetails position={position} uld={uld} isDoor={isDoor} continuesOnward={continuesOnward}
                         highlight={highlight}/>
        }>
            <ButtonBase
                onClick={onSelect}
                aria-pressed={isSelected}
                aria-label={isTarget ? `Place the selected ULD on ${position.code}` : `Position ${position.code}${uld ? `, ULD ${uld.code}` : ", empty"}`}
                sx={theme => ({
                    display: "block",
                    width: "100%",
                    minWidth: 0,
                    height: 64,
                    p: 0.5,
                    textAlign: "left",
                    borderRadius: 1,
                    border: color || isDoor || isTarget ? 2 : 1,
                    borderStyle: isTarget ? "dashed" : "solid",
                    borderColor: color ? `${color}.main` : isDoor || isTarget ? "primary.main" : "divider",
                    bgcolor: color
                        ? alpha(theme.palette[color].main, isSelected || isRelated ? 0.3 : 0.15)
                        : uld ? "action.selected" : isTarget ? alpha(theme.palette.primary.main, 0.08) : "transparent",
                    "&:hover": isTarget ? {bgcolor: alpha(theme.palette.primary.main, 0.25)} : {},
                    outline: isSelected
                        ? `3px solid ${theme.palette.primary.main}`
                        : isRelated ? `3px dashed ${theme.palette.primary.main}` : "none",
                    outlineOffset: 1,
                    opacity: isDimmed ? 0.4 : 1,
                    transition: theme.transitions.create(["opacity", "background-color"]),
                })}
            >
                <Typography variant="caption" color="text.secondary" sx={{display: "block", lineHeight: 1.2}}>
                    {position.code}{isDoor && " · door"}
                </Typography>
                {uld && (
                    <>
                        <Typography variant="caption" sx={{display: "block", fontWeight: "bold", fontSize: 10.5, lineHeight: 1.2}}>
                            {uld.code}
                        </Typography>
                        <Typography variant="caption" sx={{
                            display: "block",
                            fontSize: 10,
                            lineHeight: 1.2,
                            color: continuesOnward ? "secondary.main" : "text.secondary",
                            fontWeight: continuesOnward ? "bold" : "normal",
                        }}>
                            {uld.destination} · {uld.weight} {uld.weightUnit.toLowerCase()}
                        </Typography>
                    </>
                )}
            </ButtonBase>
        </Tooltip>
    )
}

interface CellDetailsProps {
    position: Position
    uld: Uld | undefined
    isDoor: boolean
    continuesOnward: boolean
    highlight: CellHighlight | undefined
}

function CellDetails({position, uld, isDoor, continuesOnward, highlight}: CellDetailsProps) {
    return (
        <Stack spacing={0.25}>
            <Typography variant="caption" sx={{fontWeight: "bold"}}>
                {position.code}{isDoor && " (cargo door)"}
            </Typography>
            {uld
                ? <Typography variant="caption">{uld.code}, {uld.weight} {uld.weightUnit.toLowerCase()}, to {uld.destination}</Typography>
                : <Typography variant="caption">Empty position</Typography>}
            {continuesOnward && <Typography variant="caption">Stays on board: other destination</Typography>}
            {highlight?.reasons.map(reason => <Typography key={reason} variant="caption">{reason}</Typography>)}
        </Stack>
    )
}

function Legend() {
    const swatch = (label: string, sx: SxProps<Theme>) => (
        <Stack key={label} direction="row" spacing={0.75} sx={{alignItems: "center"}}>
            <Box sx={[{width: 16, height: 16, borderRadius: 0.5}, ...(Array.isArray(sx) ? sx : [sx])]}/>
            <Typography variant="caption" color="text.secondary">{label}</Typography>
        </Stack>
    )

    return (
        <Stack direction="row" spacing={2} useFlexGap sx={{flexWrap: "wrap"}}>
            {(["BLOCKED", "BLOCKING", "HEAVIER_SIDE"] as const).map(role => swatch(findingRoleLabels[role], {
                border: 2,
                borderColor: `${findingRoleColors[role]}.main`,
                bgcolor: theme => alpha(theme.palette[findingRoleColors[role]].main, 0.15),
            }))}
            {swatch("Cargo door", {border: 2, borderColor: "primary.main"})}
            {swatch("Selected", {border: 1, borderColor: "divider", outline: 3, outlineStyle: "solid", outlineColor: "primary.main"})}
            <Typography variant="caption" sx={{color: "secondary.main", fontWeight: "bold"}}>
                Destination in colour: stays on board
            </Typography>
        </Stack>
    )
}

export function FloorPlanView({floorPlan, load, report, selectedPosition, onToggle, uldToPlace, onPlace}: FloorPlanViewProps) {
    const highlights = deckHighlights(report)
    const related = selectedPosition === null ? [] : highlights.get(selectedPosition)?.relatedPositions ?? []
    const focusing = related.length > 0
    const weights = sideWeightsKg(load.ulds, floorPlan)
    const formatKg = (kg: number) => `${Math.round(kg).toLocaleString()} kg`

    const uldAt = (code: string) => load.ulds.find(uld => uld.position === code)
    const cell = (position: Position) => {
        const isSelected = position.code === selectedPosition
        const isRelated = related.includes(position.code)
        const isTarget = uldToPlace !== null && uldAt(position.code) === undefined
        return (
            <PositionCell key={position.code} position={position} uld={uldAt(position.code)}
                          arrivalAirport={load.arrivalAirport}
                          isDoor={position.code === floorPlan.doorPosition}
                          highlight={highlights.get(position.code)}
                          isSelected={isSelected} isRelated={isRelated}
                          isDimmed={focusing && !isSelected && !isRelated}
                          isTarget={isTarget}
                          onSelect={() => isTarget ? onPlace(position.code) : onToggle(position.code)}/>
        )
    }

    const nose = floorPlan.positions.filter(position => position.kind === "NOSE")
    const tail = floorPlan.positions.filter(position => position.kind === "TAIL")
    const rows = [...new Set(floorPlan.positions
        .filter(position => position.kind === "LEFT" || position.kind === "RIGHT")
        .map(position => position.code[0]))]

    return (
        <Stack spacing={1.5}>
            <Stack direction="row" sx={{justifyContent: "space-between"}}>
                <Typography variant="caption" color="text.secondary">Nose</Typography>
                <Typography variant="caption" color="text.secondary">Right side on top, left side below</Typography>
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
            <Typography variant="body2" color="text.secondary">
                Right side {formatKg(weights.right)} · Left side {formatKg(weights.left)}
                {weights.left !== weights.right &&
                    ` · ${weights.left > weights.right ? "left" : "right"} side is ${formatKg(Math.abs(weights.left - weights.right))} heavier`}
            </Typography>
            <Legend/>
            {!report && (
                <Typography variant="caption" color="text.secondary">
                    Problems are highlighted on the deck once the checks have run.
                </Typography>
            )}
        </Stack>
    )
}
