import type {FlightStatus} from "./Flight.ts"

export interface FlightFilter {
    flightNumber: string
    date: string
    departureAirport: string
    arrivalAirport: string
    status: FlightStatus | ""
}
