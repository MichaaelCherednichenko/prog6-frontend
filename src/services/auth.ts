import axios from "axios"

// Only calls to our own backend carry the token. A call with plain `axios` (to another API) does not.
export const backend = axios.create({baseURL: import.meta.env.VITE_BACKEND_URL})

export function addAccessTokenToAuthHeader(token: string | undefined) {
    if (token) {
        backend.defaults.headers.common["Authorization"] = `Bearer ${token}`
    } else {
        removeAccessTokenFromAuthHeader()
    }
}

export function removeAccessTokenFromAuthHeader() {
    delete backend.defaults.headers.common["Authorization"]
}
