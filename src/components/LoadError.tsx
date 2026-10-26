import {Alert, Button} from "@mui/material"

interface LoadErrorProps {
    message: string
    onRetry: () => void
}

export function LoadError({message, onRetry}: LoadErrorProps) {
    return (
        <Alert
            severity="error"
            action={<Button color="inherit" size="small" onClick={onRetry}>Try again</Button>}
        >
            {message}
        </Alert>
    )
}
