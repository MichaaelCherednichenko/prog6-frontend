import {backend} from "./auth.ts"
import type {CheckReport} from "../model/CheckReport.ts"
import type {FloorPlan} from "../model/FloorPlan.ts"
import type {FinalLoad, Load} from "../model/Load.ts"
import {checkReportSchema, finalLoadSchema, floorPlanSchema, loadSchema} from "../model/schemas.ts"

function loadUrl(flightNumber: string, date: string, departureAirport: string) {
    return `/api/flights/${flightNumber}/${date}/${departureAirport}/load`
}

export async function getLoad(flightNumber: string, date: string, departureAirport: string): Promise<Load> {
    const {data} = await backend.get(loadUrl(flightNumber, date, departureAirport))
    return loadSchema.parse(data)
}

export async function getFloorPlan(flightNumber: string, date: string, departureAirport: string): Promise<FloorPlan> {
    const {data} = await backend.get(`${loadUrl(flightNumber, date, departureAirport)}/floor-plan`)
    return floorPlanSchema.parse(data)
}

export async function getChecks(flightNumber: string, date: string, departureAirport: string): Promise<CheckReport> {
    const {data} = await backend.get(`${loadUrl(flightNumber, date, departureAirport)}/checks`)
    return checkReportSchema.parse(data)
}

export async function placeUld(flightNumber: string, date: string, departureAirport: string, uldCode: string, position: string): Promise<Load> {
    const {data} = await backend.put(`${loadUrl(flightNumber, date, departureAirport)}/ulds/${uldCode}/position`, {position})
    return loadSchema.parse(data)
}

export async function unplaceUld(flightNumber: string, date: string, departureAirport: string, uldCode: string): Promise<Load> {
    const {data} = await backend.delete(`${loadUrl(flightNumber, date, departureAirport)}/ulds/${uldCode}/position`)
    return loadSchema.parse(data)
}

export async function declareFinal(flightNumber: string, date: string, departureAirport: string, confirmedWarnings: string[]): Promise<FinalLoad> {
    const {data} = await backend.post(`${loadUrl(flightNumber, date, departureAirport)}/final`, {confirmedWarnings})
    return finalLoadSchema.parse(data)
}
