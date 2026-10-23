import axios from "axios"
import type {Flight} from "../model/Flight.ts"
import type {FlightFilter} from "../model/FlightFilter.ts"

export async function getFlights(filter: FlightFilter): Promise<Flight[]> {
    const params = Object.fromEntries(Object.entries(filter).filter(([, value]) => value !== ""))
    const {data: flights} = await axios.get<Flight[]>("/api/flights", {params})
    return flights
}

export async function getFlight(flightNumber: string, date: string, departureAirport: string): Promise<Flight> {
    const {data: flight} = await axios.get<Flight>(`/api/flights/${flightNumber}/${date}/${departureAirport}`)
    return flight
}
