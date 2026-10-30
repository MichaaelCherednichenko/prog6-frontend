import {z} from "zod"
import {floorPlanSchema, positionKindSchema, positionSchema} from "./schemas.ts"

export type PositionKind = z.infer<typeof positionKindSchema>

export type Position = z.infer<typeof positionSchema>

export type FloorPlan = z.infer<typeof floorPlanSchema>
