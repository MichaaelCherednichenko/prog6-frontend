import {Alert, Button, Paper, Stack, TextField, Typography} from "@mui/material"
import {useForm} from "react-hook-form"
import {zodResolver} from "@hookform/resolvers/zod"
import type {ActualTimeFormData} from "../model/Flight.ts"
import {BRUSSELS_TIME_ZONE, toBrusselsDateTime} from "../model/TimeZone.ts"
import {actualTimeFormSchema} from "../model/schemas.ts"

interface ActualTimeFormProps {
    label: string
    onSubmit: (data: ActualTimeFormData) => void
    isPending: boolean
    errorMessage: string | null
}

export function ActualTimeForm({label, onSubmit, isPending, errorMessage}: ActualTimeFormProps) {
    const {
        register,
        handleSubmit,
        formState: {errors, isSubmitting},
    } = useForm<ActualTimeFormData>({
        resolver: zodResolver(actualTimeFormSchema),
        mode: "onTouched",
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
                        {...register("time")}
                    />
                    {errorMessage && <Alert severity="error">{errorMessage}</Alert>}
                    <Button type="submit" variant="contained" disabled={isSubmitting || isPending}>
                        {errorMessage ? "Try again" : "Record"}
                    </Button>
                </Stack>
            </form>
        </Paper>
    )
}
