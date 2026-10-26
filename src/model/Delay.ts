import {z} from "zod"
import {delayCorrectionSchema, delayFormSchema} from "./schemas.ts"

export type DelaySide = "DEPARTURE" | "ARRIVAL"

export type Delay = {
    id: string
    side: DelaySide
    minutes: number
    code: string
    description: string
}

export type NewDelay = Omit<Delay, "id">

export type DelayFormData = z.infer<typeof delayFormSchema>

export type DelayCorrection = z.infer<typeof delayCorrectionSchema>
