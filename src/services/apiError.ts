import axios from "axios"

export function errorMessageOf(error: unknown, fallback: string): string {
    if (axios.isAxiosError(error)) {
        if (!error.response) {
            return "The server could not be reached"
        }
        if (error.response.status === 401) {
            return "Your session has expired. Log in again"
        }
        if (error.response.status === 403) {
            return "You are not allowed to do this with your role"
        }
        const detail = error.response.data?.detail
        if (typeof detail === "string" && detail !== "") {
            return detail
        }
    }
    return fallback
}
