export type Role = "FLIGHT_PLANNER" | "LOAD_PLANNER" | "ADMIN"

export interface User {
    name: string
    roles: Role[]
}
