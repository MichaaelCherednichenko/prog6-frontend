import type {FlightStatus} from "./Flight.ts"

export type FlightFilter = {
    flightNumber: string
    date: string
    departureAirport: string
    arrivalAirport: string
    status: FlightStatus | ""
}
