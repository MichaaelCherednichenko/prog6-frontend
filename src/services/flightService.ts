import {backend} from "./auth.ts"
import type {DelayCorrection, NewDelay} from "../model/Delay.ts"
import type {Flight} from "../model/Flight.ts"
import type {FlightFilter} from "../model/FlightFilter.ts"
import {flightSchema} from "../model/schemas.ts"

export async function getFlights(filter: FlightFilter): Promise<Flight[]> {
    const params = Object.fromEntries(Object.entries(filter).filter(([, value]) => value !== ""))
    const {data: flights} = await backend.get<Flight[]>("/api/flights", {params})
    return flights
}

export async function getFlight(flightNumber: string, date: string, departureAirport: string): Promise<Flight> {
    const {data} = await backend.get(`/api/flights/${flightNumber}/${date}/${departureAirport}`)
    return flightSchema.parse(data)
}

export async function registerDelay(flightNumber: string, date: string, departureAirport: string, delay: NewDelay): Promise<Flight> {
    const {data: flight} = await backend.post<Flight>(`/api/flights/${flightNumber}/${date}/${departureAirport}/delays`, delay)
    return flight
}

export async function correctDelay(flightNumber: string, date: string, departureAirport: string, delayId: string, correction: DelayCorrection): Promise<Flight> {
    const {data: flight} = await backend.put<Flight>(`/api/flights/${flightNumber}/${date}/${departureAirport}/delays/${delayId}`, correction)
    return flight
}

export async function removeDelay(flightNumber: string, date: string, departureAirport: string, delayId: string): Promise<Flight> {
    const {data: flight} = await backend.delete<Flight>(
        `/api/flights/${flightNumber}/${date}/${departureAirport}/delays/${delayId}`)
    return flight
}

export async function recordDeparture(flightNumber: string, date: string, departureAirport: string, time: string): Promise<Flight> {
    const {data: flight} = await backend.post<Flight>(`/api/flights/${flightNumber}/${date}/${departureAirport}/departure`, {time})
    return flight
}

export async function recordArrival(flightNumber: string, date: string, departureAirport: string, time: string): Promise<Flight> {
    const {data: flight} = await backend.post<Flight>(`/api/flights/${flightNumber}/${date}/${departureAirport}/arrival`, {time})
    return flight
}
