import {Alert, Autocomplete, Box, Button, MenuItem, Stack, TextField, Typography} from "@mui/material"
import {Controller, useForm, useWatch} from "react-hook-form"
import {zodResolver} from "@hookform/resolvers/zod"
import type {DelayFormData} from "../model/Delay.ts"
import {delayFormSchema} from "../model/schemas.ts"
import type {Flight} from "../model/Flight.ts"
import {delayUnavailableReason} from "../model/flightActions.ts"
import {delayCodes} from "../model/delayCodes.ts"
import {formatInstant} from "../model/timeFormat.ts"

interface DelayFormProps {
    flight: Flight
    onSubmit: (data: DelayFormData) => void
    onCancel: () => void
    isPending: boolean
    errorMessage: string | null
}

export function DelayForm({flight, onSubmit, onCancel, isPending, errorMessage}: DelayFormProps) {
    const departureReason = delayUnavailableReason(flight, "DEPARTURE")
    const arrivalReason = delayUnavailableReason(flight, "ARRIVAL")
    const {
        register,
        handleSubmit,
        control,
        formState: {errors, isSubmitting},
    } = useForm<DelayFormData>({
        resolver: zodResolver(delayFormSchema),
        mode: "onTouched",
        defaultValues: {
            side: departureReason ? "ARRIVAL" : "DEPARTURE",
            code: "",
            description: "",
        },
    })
    const side = useWatch({control, name: "side"})
    const minutes = useWatch({control, name: "minutes"})
    const currentEstimate = side === "DEPARTURE" ? flight.estimatedDeparture : flight.estimatedArrival
    const newEstimate = Number.isFinite(minutes) && minutes > 0
        ? new Date(new Date(currentEstimate).getTime() + minutes * 60_000)
        : null

    return (
        <Box sx={{px: 3, pb: 3, pt: 1, width: "35rem", maxWidth: "100%"}}>
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <Stack spacing={2}>
                    <Controller
                        name="side"
                        control={control}
                        render={({field}) => (
                            <TextField
                                select
                                label="Side"
                                variant="outlined"
                                fullWidth
                                helperText={departureReason ?? arrivalReason}
                                {...field}
                            >
                                <MenuItem value="DEPARTURE" disabled={!!departureReason}>Departure</MenuItem>
                                <MenuItem value="ARRIVAL" disabled={!!arrivalReason}>Arrival</MenuItem>
                            </TextField>
                        )}
                    />
                    <TextField
                        label="Delay (minutes)"
                        variant="outlined"
                        type="number"
                        required
                        autoFocus
                        error={!!errors.minutes}
                        helperText={errors.minutes?.message}
                        {...register("minutes", {valueAsNumber: true})}
                    />
                    <Typography variant="body2" color={newEstimate ? "warning.main" : "text.secondary"}>
                        {newEstimate
                            ? `New estimated ${side === "DEPARTURE" ? "departure" : "arrival"}: ${formatInstant(newEstimate)} (now ${formatInstant(currentEstimate)})`
                            : `Current estimated ${side === "DEPARTURE" ? "departure" : "arrival"}: ${formatInstant(currentEstimate)}`}
                    </Typography>
                    <Controller
                        name="code"
                        control={control}
                        render={({field, fieldState}) => (
                            <Autocomplete
                                options={delayCodes}
                                value={delayCodes.find(option => option.code === field.value) ?? null}
                                onChange={(_, option) => field.onChange(option?.code ?? "")}
                                onBlur={field.onBlur}
                                getOptionLabel={option => `${option.code} - ${option.name}`}
                                isOptionEqualToValue={(option, value) => option.code === value.code}
                                autoHighlight
                                renderInput={params => (
                                    <TextField
                                        {...params}
                                        inputRef={field.ref}
                                        label="Delay code"
                                        required
                                        error={!!fieldState.error}
                                        helperText={fieldState.error?.message ?? "Type the code or a word of the reason, such as 23 or cargo"}
                                    />
                                )}
                            />
                        )}
                    />
                    <TextField
                        label="Description"
                        variant="outlined"
                        required
                        fullWidth
                        multiline
                        rows={2}
                        error={!!errors.description}
                        helperText={errors.description?.message}
                        {...register("description")}
                    />
                    {errorMessage && <Alert severity="error">{errorMessage}</Alert>}
                    <Stack direction="row" spacing={1} sx={{justifyContent: "flex-end"}}>
                        <Button onClick={onCancel}>Cancel</Button>
                        <Button type="submit" variant="contained" disabled={isSubmitting || isPending}>
                            {errorMessage ? "Try again" : "Register delay"}
                        </Button>
                    </Stack>
                </Stack>
            </form>
        </Box>
    )
}
