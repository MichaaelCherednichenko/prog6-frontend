export type Role = "FLIGHT_PLANNER" | "LOAD_PLANNER" | "ADMIN"

export type User = {
    name: string
    roles: Role[]
}
