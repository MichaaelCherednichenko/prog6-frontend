import {z} from "zod"
import type {Delay} from "./Delay.ts"
import {actualTimeFormSchema} from "./schemas.ts"

export type FlightStatus = "SCHEDULED" | "DEPARTED" | "LANDED"

export type Flight = {
    flightNumber: string
    scheduledDepartureDate: string
    departureAirport: string
    arrivalAirport: string
    aircraftRegistration: string
    scheduledDeparture: string
    scheduledArrival: string
    estimatedDeparture: string
    estimatedArrival: string
    status: FlightStatus
    actualDeparture: string | null
    actualArrival: string | null
    loadFinal: boolean
    delays: Delay[]
}

export type ActualTimeFormData = z.infer<typeof actualTimeFormSchema>
