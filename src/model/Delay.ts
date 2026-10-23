export type DelaySide = "DEPARTURE" | "ARRIVAL"

export type Delay = {
    id: string
    side: DelaySide
    minutes: number
    code: string
    description: string
}

export type NewDelay = Omit<Delay, "id">

export type DelayCorrection = Pick<Delay, "minutes" | "description">
