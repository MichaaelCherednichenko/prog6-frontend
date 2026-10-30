export const BRUSSELS_TIME_ZONE = "Europe/Brussels"

function brusselsOffsetInMinutes(instant: Date): number {
    const offset = new Intl.DateTimeFormat("en-US", {timeZone: BRUSSELS_TIME_ZONE, timeZoneName: "longOffset"})
        .formatToParts(instant)
        .find(part => part.type === "timeZoneName")?.value ?? ""
    const match = /GMT([+-])(\d{2}):(\d{2})/.exec(offset)
    if (!match) {
        return 0
    }
    const minutes = Number(match[2]) * 60 + Number(match[3])
    return match[1] === "-" ? -minutes : minutes
}

export function toUtcInstant(brusselsDateTime: string): string {
    const wallClockAsUtc = new Date(`${brusselsDateTime}:00Z`)
    const firstGuess = new Date(wallClockAsUtc.getTime() - brusselsOffsetInMinutes(wallClockAsUtc) * 60000)
    const secondGuess = new Date(wallClockAsUtc.getTime() - brusselsOffsetInMinutes(firstGuess) * 60000)
    return secondGuess.toISOString()
}

export function toBrusselsDateTime(instant: Date): string {
    return new Intl.DateTimeFormat("sv-SE", {
        timeZone: BRUSSELS_TIME_ZONE,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        hour: "2-digit",
        minute: "2-digit",
    }).format(instant).replace(" ", "T")
}
