import {z} from "zod"
import {checkKindSchema, checkReportSchema, checkResultSchema} from "./schemas.ts"

export type CheckKind = z.infer<typeof checkKindSchema>

export type CheckResult = z.infer<typeof checkResultSchema>

export type CheckReport = z.infer<typeof checkReportSchema>
