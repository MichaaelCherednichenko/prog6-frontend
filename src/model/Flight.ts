import {z} from "zod"
import {actualTimeFormSchema, flightSchema, flightStatusSchema} from "./schemas.ts"

export type FlightStatus = z.infer<typeof flightStatusSchema>

export type Flight = z.infer<typeof flightSchema>

export type ActualTimeFormData = z.infer<typeof actualTimeFormSchema>
