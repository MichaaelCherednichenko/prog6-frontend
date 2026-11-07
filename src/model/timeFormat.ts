import {BRUSSELS_TIME_ZONE} from "./TimeZone.ts"

const formatter = new Intl.DateTimeFormat(undefined, {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
    timeZoneName: "short",
    timeZone: BRUSSELS_TIME_ZONE,
})

export function formatInstant(instant: string | Date): string {
    return formatter.format(new Date(instant))
}
