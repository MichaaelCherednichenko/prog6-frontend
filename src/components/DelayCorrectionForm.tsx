import {Alert, Button, Paper, Stack, TextField, Typography} from "@mui/material"
import {useForm} from "react-hook-form"
import {zodResolver} from "@hookform/resolvers/zod"
import type {Delay, DelayCorrection} from "../model/Delay.ts"
import {delayCorrectionSchema} from "../model/schemas.ts"

interface DelayCorrectionFormProps {
    delay: Delay
    onSubmit: (data: DelayCorrection) => void
    isPending: boolean
    errorMessage: string | null
}

export function DelayCorrectionForm({delay, onSubmit, isPending, errorMessage}: DelayCorrectionFormProps) {
    const {
        register,
        handleSubmit,
        formState: {errors, isSubmitting},
    } = useForm<DelayCorrection>({
        resolver: zodResolver(delayCorrectionSchema),
        mode: "onTouched",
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
                        {...register("minutes", {valueAsNumber: true})}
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
                    <Button type="submit" variant="contained" disabled={isSubmitting || isPending}>
                        {errorMessage ? "Try again" : "Save delay"}
                    </Button>
                </Stack>
            </form>
        </Paper>
    )
}
