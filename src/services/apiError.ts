import axios from "axios"

export function errorMessageOf(error: unknown, fallback: string): string {
    if (axios.isAxiosError(error)) {
        if (!error.response) {
            return "The server could not be reached"
        }
        const detail = error.response.data?.detail
        if (typeof detail === "string" && detail !== "") {
            return detail
        }
    }
    return fallback
}
