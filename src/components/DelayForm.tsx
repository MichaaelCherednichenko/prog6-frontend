import {Button, MenuItem, Paper, Stack, TextField} from "@mui/material"
import {Controller, useForm} from "react-hook-form"
import type {NewDelay} from "../model/Delay.ts"
import type {Flight} from "../model/Flight.ts"
import {delayUnavailableReason} from "../model/flightActions.ts"
import {delayCodes} from "../model/delayCodes.ts"

interface DelayFormProps {
    flight: Flight
    onSubmit: (data: NewDelay) => void
}

export function DelayForm({flight, onSubmit}: DelayFormProps) {
    const departureReason = delayUnavailableReason(flight, "DEPARTURE")
    const arrivalReason = delayUnavailableReason(flight, "ARRIVAL")
    const {
        register,
        handleSubmit,
        control,
        formState: {errors, isSubmitting},
    } = useForm<NewDelay>({
        defaultValues: {
            side: departureReason ? "ARRIVAL" : "DEPARTURE",
            minutes: 15,
            code: "",
            description: "",
        },
    })

    return (
        <Paper variant="outlined" sx={{p: 3, width: "35rem"}}>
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
                        error={!!errors.minutes}
                        helperText={errors.minutes?.message}
                        {...register("minutes", {
                            required: "Minutes are required",
                            valueAsNumber: true,
                            validate: (v) =>
                                Number.isInteger(v) && v > 0 || "Enter a positive whole number",
                        })}
                    />
                    <Controller
                        name="code"
                        control={control}
                        rules={{required: "Choose a delay code"}}
                        render={({field, fieldState}) => (
                            <TextField
                                select
                                label="Delay code"
                                variant="outlined"
                                required
                                fullWidth
                                error={!!fieldState.error}
                                helperText={fieldState.error?.message}
                                {...field}
                            >
                                {delayCodes.map(option =>
                                    <MenuItem key={option.code} value={option.code}>
                                        {option.code} - {option.name}
                                    </MenuItem>
                                )}
                            </TextField>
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
                        {...register("description", {
                            required: "A description is required",
                        })}
                    />
                    <Button type="submit" variant="contained" disabled={isSubmitting}>Register delay</Button>
                </Stack>
            </form>
        </Paper>
    )
}
