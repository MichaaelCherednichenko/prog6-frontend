import {z} from "zod"
import {toUtcInstant} from "./TimeZone.ts"

export const MIN_DELAY_MINUTES = 1
export const MAX_DELAY_MINUTES = 720

export const delaySideSchema = z.enum(["DEPARTURE", "ARRIVAL"])

export const delayFormSchema = z.object({
    side: delaySideSchema,
    minutes: z.number({error: "Enter the delay in minutes"})
        .int("Enter a whole number")
        .min(MIN_DELAY_MINUTES, `At least ${MIN_DELAY_MINUTES} minute`)
        .max(MAX_DELAY_MINUTES, `At most ${MAX_DELAY_MINUTES} minutes (12 hours)`),
    code: z.string().min(1, "Choose a delay code"),
    description: z.string().trim().min(1, "A description is required"),
})

export const delayCorrectionSchema = delayFormSchema.pick({minutes: true, description: true})

export const actualTimeFormSchema = z.object({
    time: z.string()
        .min(1, "A time is required")
        .refine(time => !time || new Date(toUtcInstant(time)) <= new Date(), "The time cannot be in the future"),
})

export const dateParamSchema = z.iso.date()

export const flightParamsSchema = z.object({
    flightNumber: z.string().min(1),
    date: dateParamSchema,
    departureAirport: z.string().min(1),
})

export const delaySchema = z.object({
    id: z.string(),
    side: delaySideSchema,
    minutes: z.number(),
    code: z.string(),
    description: z.string(),
})

export const flightStatusSchema = z.enum(["SCHEDULED", "DEPARTED", "LANDED"])

export const flightSchema = z.object({
    flightNumber: z.string(),
    scheduledDepartureDate: z.iso.date(),
    departureAirport: z.string(),
    arrivalAirport: z.string(),
    aircraftRegistration: z.string(),
    scheduledDeparture: z.iso.datetime(),
    scheduledArrival: z.iso.datetime(),
    estimatedDeparture: z.iso.datetime(),
    estimatedArrival: z.iso.datetime(),
    status: flightStatusSchema,
    actualDeparture: z.iso.datetime().nullable(),
    actualArrival: z.iso.datetime().nullable(),
    loadFinal: z.boolean(),
    delays: z.array(delaySchema),
})

export const uldSchema = z.object({
    code: z.string(),
    weight: z.number(),
    weightUnit: z.string(),
    destination: z.string(),
    position: z.string().nullable(),
})

export const loadSchema = z.object({
    flightNumber: z.string(),
    scheduledDepartureDate: z.iso.date(),
    departureAirport: z.string(),
    arrivalAirport: z.string(),
    aircraftType: z.string(),
    scheduledDeparture: z.iso.datetime(),
    estimatedDeparture: z.iso.datetime(),
    loadingWindowOpens: z.iso.datetime(),
    loadingWindowCloses: z.iso.datetime(),
    finalised: z.boolean(),
    flightDeparted: z.boolean(),
    ulds: z.array(uldSchema),
})

export const finalLoadSchema = z.object({
    flightNumber: z.string(),
    scheduledDepartureDate: z.iso.date(),
    departureAirport: z.string(),
    loaded: z.array(uldSchema),
    leftBehind: z.array(uldSchema),
})

export const positionKindSchema = z.enum(["LEFT", "RIGHT", "NOSE", "TAIL"])

export const positionSchema = z.object({
    code: z.string(),
    kind: positionKindSchema,
})

export const floorPlanSchema = z.object({
    aircraftType: z.string(),
    doorPosition: z.string(),
    positions: z.array(positionSchema),
})

export const checkKindSchema = z.enum(["HARD", "SOFT"])

export const findingRoleSchema = z.enum(["BLOCKED", "BLOCKING", "HEAVIER_SIDE"])

export const checkFindingSchema = z.object({
    position: z.string(),
    uldCode: z.string(),
    role: findingRoleSchema,
    relatedPositions: z.array(z.string()),
})

export const checkResultSchema = z.object({
    name: z.string(),
    kind: checkKindSchema,
    passed: z.boolean(),
    failureReason: z.string().nullable(),
    findings: z.array(checkFindingSchema),
})

export const checkReportSchema = z.object({
    allHardChecksPassed: z.boolean(),
    checks: z.array(checkResultSchema),
})
