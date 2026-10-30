import {z} from "zod"
import {delayCorrectionSchema, delayFormSchema, delaySchema, delaySideSchema} from "./schemas.ts"

export type DelaySide = z.infer<typeof delaySideSchema>

export type Delay = z.infer<typeof delaySchema>

export type NewDelay = Omit<Delay, "id">

export type DelayFormData = z.infer<typeof delayFormSchema>

export type DelayCorrection = z.infer<typeof delayCorrectionSchema>
