import {type Role, roleLabels} from "./User.ts"

export function roleRequiredReason(hasRole: (role: Role) => boolean, role: Role, action: string): string | null {
    return hasRole(role) ? null : `Only a ${roleLabels[role]} can ${action}`
}
