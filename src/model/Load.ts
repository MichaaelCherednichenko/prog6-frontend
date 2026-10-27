export type Uld = {
    code: string
    weight: number
    weightUnit: string
    destination: string
    position: string | null
}

export type Load = {
    flightNumber: string
    scheduledDepartureDate: string
    departureAirport: string
    arrivalAirport: string
    aircraftType: string
    scheduledDeparture: string
    estimatedDeparture: string
    loadingWindowOpens: string
    loadingWindowCloses: string
    finalised: boolean
    flightDeparted: boolean
    ulds: Uld[]
}

export type FinalLoad = {
    flightNumber: string
    scheduledDepartureDate: string
    departureAirport: string
    loaded: Uld[]
    leftBehind: Uld[]
}
