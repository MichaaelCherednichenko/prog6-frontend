import {Button, Paper, Stack, TextField, Typography} from "@mui/material"
import {useForm} from "react-hook-form"
import type {ActualTimeFormData} from "../model/Flight.ts"
import {BRUSSELS_TIME_ZONE, toBrusselsDateTime, toUtcInstant} from "../model/TimeZone.ts"

interface ActualTimeFormProps {
    label: string
    onSubmit: (data: ActualTimeFormData) => void
}

export function ActualTimeForm({label, onSubmit}: ActualTimeFormProps) {
    const {
        register,
        handleSubmit,
        formState: {errors, isSubmitting},
    } = useForm<ActualTimeFormData>({
        defaultValues: {
            time: toBrusselsDateTime(new Date()),
        },
    })

    return (
        <Paper variant="outlined" sx={{p: 3, width: "35rem"}}>
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <Stack spacing={2}>
                    <Typography variant="body2" color="text.secondary">
                        Enter the time in Brussels time ({BRUSSELS_TIME_ZONE})
                    </Typography>
                    <TextField
                        label={label}
                        variant="outlined"
                        type="datetime-local"
                        required
                        error={!!errors.time}
                        helperText={errors.time?.message}
                        slotProps={{inputLabel: {shrink: true}}}
                        {...register("time", {
                            required: "A time is required",
                            validate: (v) =>
                                new Date(toUtcInstant(v)) <= new Date() || "The time cannot be in the future",
                        })}
                    />
                    <Button type="submit" variant="contained" disabled={isSubmitting}>Record</Button>
                </Stack>
            </form>
        </Paper>
    )
}
