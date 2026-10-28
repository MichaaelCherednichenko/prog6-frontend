import type {Load} from "./Load.ts"

export type LoadingWindowStatus = "NOT_OPEN_YET" | "OPEN" | "CLOSED"

export function loadingWindowStatus(load: Load, now: Date = new Date()): LoadingWindowStatus {
    if (now < new Date(load.loadingWindowOpens)) {
        return "NOT_OPEN_YET"
    }
    if (now > new Date(load.loadingWindowCloses)) {
        return "CLOSED"
    }
    return "OPEN"
}
