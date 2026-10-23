import {Button, Paper, Stack, TextField, Typography} from "@mui/material"
import {useForm} from "react-hook-form"
import type {Delay, DelayCorrection} from "../model/Delay.ts"

interface DelayCorrectionFormProps {
    delay: Delay
    onSubmit: (data: DelayCorrection) => void
}

export function DelayCorrectionForm({delay, onSubmit}: DelayCorrectionFormProps) {
    const {
        register,
        handleSubmit,
        formState: {errors, isSubmitting},
    } = useForm<DelayCorrection>({
        defaultValues: {
            minutes: delay.minutes,
            description: delay.description,
        },
    })

    return (
        <Paper variant="outlined" sx={{p: 3, width: "35rem"}}>
            <form onSubmit={handleSubmit(onSubmit)} noValidate>
                <Stack spacing={2}>
                    <Typography variant="subtitle1">
                        {delay.side} delay, code {delay.code}
                    </Typography>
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
                    <Button type="submit" variant="contained" disabled={isSubmitting}>Save delay</Button>
                </Stack>
            </form>
        </Paper>
    )
}
