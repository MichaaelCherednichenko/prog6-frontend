import type {CheckFinding, CheckReport, FindingRole} from "./CheckReport.ts"
import type {FloorPlan} from "./FloorPlan.ts"
import type {Uld} from "./Load.ts"

export interface CellHighlight {
    roles: FindingRole[]
    relatedPositions: string[]
    reasons: string[]
}

export interface SideWeights {
    left: number
    right: number
}

const KG_PER_LB = 0.45359237

const rolesBySeverity: FindingRole[] = ["BLOCKED", "BLOCKING", "HEAVIER_SIDE"]

export const findingRoleLabels: Record<FindingRole, string> = {
    BLOCKED: "Cannot be unloaded",
    BLOCKING: "In the way",
    HEAVIER_SIDE: "Heavier side",
}

export const findingRoleColors: Record<FindingRole, "error" | "warning" | "info"> = {
    BLOCKED: "error",
    BLOCKING: "warning",
    HEAVIER_SIDE: "info",
}

function reasonOf(finding: CheckFinding): string {
    const related = finding.relatedPositions.join(", ")
    switch (finding.role) {
        case "BLOCKED":
            return `Cannot be unloaded: ${related} ${finding.relatedPositions.length === 1 ? "is" : "are"} in the way`
        case "BLOCKING":
            return `In the way of unloading ${related}`
        case "HEAVIER_SIDE":
            return "On the heavier side of the deck"
    }
}

export function deckHighlights(report: CheckReport | undefined): Map<string, CellHighlight> {
    const highlights = new Map<string, CellHighlight>()
    for (const check of report?.checks ?? []) {
        for (const finding of check.findings) {
            const highlight = highlights.get(finding.position) ?? {roles: [], relatedPositions: [], reasons: []}
            highlight.roles.push(finding.role)
            highlight.relatedPositions.push(...finding.relatedPositions)
            highlight.reasons.push(reasonOf(finding))
            highlights.set(finding.position, highlight)
        }
    }
    return highlights
}

export function mainRole(highlight: CellHighlight | undefined): FindingRole | null {
    return rolesBySeverity.find(role => highlight?.roles.includes(role)) ?? null
}

export function weightInKg(uld: Uld): number {
    return uld.weightUnit === "LB" ? uld.weight * KG_PER_LB : uld.weight
}

export function sideWeightsKg(ulds: Uld[], floorPlan: FloorPlan): SideWeights {
    const kindOf = new Map(floorPlan.positions.map(position => [position.code, position.kind]))
    const weights: SideWeights = {left: 0, right: 0}
    for (const uld of ulds) {
        const kind = uld.position === null ? undefined : kindOf.get(uld.position)
        if (kind === "LEFT") {
            weights.left += weightInKg(uld)
        } else if (kind === "RIGHT") {
            weights.right += weightInKg(uld)
        }
    }
    return weights
}
