export type CheckKind = "HARD" | "SOFT"

export type CheckResult = {
    name: string
    kind: CheckKind
    passed: boolean
    failureReason: string | null
}

export type CheckReport = {
    allHardChecksPassed: boolean
    checks: CheckResult[]
}
