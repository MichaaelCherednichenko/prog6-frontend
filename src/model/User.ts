export type Role = "flight_planner" | "load_planner" | "admin"

export const roles: Role[] = ["flight_planner", "load_planner", "admin"]

export const roleLabels: Record<Role, string> = {
    flight_planner: "flight planner",
    load_planner: "load planner",
    admin: "admin",
}

export type User = {
    name: string
    roles: string[]
}
