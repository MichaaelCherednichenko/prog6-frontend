export type PositionKind = "LEFT" | "RIGHT" | "NOSE" | "TAIL"

export type Position = {
    code: string
    kind: PositionKind
}

export type FloorPlan = {
    aircraftType: string
    doorPosition: string
    positions: Position[]
}
