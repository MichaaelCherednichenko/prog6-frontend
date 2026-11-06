import {z} from "zod"
import {checkFindingSchema, checkKindSchema, checkReportSchema, checkResultSchema, findingRoleSchema} from "./schemas.ts"

export type CheckKind = z.infer<typeof checkKindSchema>

export type FindingRole = z.infer<typeof findingRoleSchema>

export type CheckFinding = z.infer<typeof checkFindingSchema>

export type CheckResult = z.infer<typeof checkResultSchema>

export type CheckReport = z.infer<typeof checkReportSchema>
