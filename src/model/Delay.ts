export type DelaySide = "DEPARTURE" | "ARRIVAL"

export interface Delay {
    id: string
    side: DelaySide
    minutes: number
    code: string
    description: string
}
