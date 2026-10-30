import {z} from "zod"
import {finalLoadSchema, loadSchema, uldSchema} from "./schemas.ts"

export type Uld = z.infer<typeof uldSchema>

export type Load = z.infer<typeof loadSchema>

export type FinalLoad = z.infer<typeof finalLoadSchema>
