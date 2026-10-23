import type {DelaySide} from "./Delay.ts"
import type {Flight} from "./Flight.ts"

function describeState(flight: Flight): string {
    return flight.status === "DEPARTED" ? "has already departed" : "has already landed"
}

export function delayUnavailableReason(flight: Flight, side: DelaySide): string | null {
    const allowed = side === "DEPARTURE" ? flight.status === "SCHEDULED" : flight.status === "SCHEDULED" || flight.status === "DEPARTED"
    const name = side === "DEPARTURE" ? "A departure delay" : "An arrival delay"
    return allowed ? null : `${name} can no longer be changed: the flight ${describeState(flight)}`
}

export function registerDelayUnavailableReason(flight: Flight): string | null {
    return flight.status === "LANDED" ? "Delays can no longer be registered: the flight has already landed" : null
}

export function departureUnavailableReason(flight: Flight): string | null {
    if (flight.status !== "SCHEDULED") {
        return `The departure cannot be recorded: the flight ${describeState(flight)}`
    }
    if (!flight.loadFinal) {
        return "The departure cannot be recorded yet: the load has not been declared final"
    }
    return null
}

export function arrivalUnavailableReason(flight: Flight): string | null {
    if (flight.status === "SCHEDULED") {
        return "The arrival cannot be recorded: the flight has not departed yet"
    }
    if (flight.status === "LANDED") {
        return "The arrival cannot be recorded: the flight has already landed"
    }
    return null
}
