import {useState} from "react"
import {Alert, Button, Chip, LinearProgress, Stack, Typography} from "@mui/material"
import type {CheckResult} from "../model/CheckReport.ts"
import type {Load} from "../model/Load.ts"
import {findingRoleColors, findingRoleLabels} from "../model/deck.ts"
import {useLoadCheckReport} from "../hooks/load.ts"
import {DeclareFinalDialog} from "./DeclareFinalDialog.tsx"
import {LoadError} from "./LoadError.tsx"

interface LoadChecksProps {
    load: Load
    selectedPosition: string | null
    onToggle: (position: string) => void
}

function statusChip(check: CheckResult) {
    if (check.passed) {
        return <Chip size="small" color="success" label="Passed" sx={{width: 70}}/>
    }
    return check.kind === "HARD" ? <Chip size="small" color="error" label="Failed" sx={{width: 70}}/> : <Chip size="small" color="warning" label="Warning" sx={{width: 70}}/>
}

export function LoadChecks({load, selectedPosition, onToggle}: LoadChecksProps) {
    const [isDeclaring, setIsDeclaring] = useState(false)
    const {roleReason, enabled: canRun, isLoading, isFetching, errorMessage, report, runChecks} = useLoadCheckReport(load)

    if (load.finalised) {
        const leftBehind = load.ulds.filter(uld => uld.position === null)
        return (
            <Stack spacing={1}>
                <Alert severity="success">This load is final and can no longer be changed.</Alert>
                <Typography variant="body2" color="text.secondary">
                    {leftBehind.length === 0
                        ? "All booked ULDs are loaded."
                        : `Left behind: ${leftBehind.map(uld => uld.code).join(", ")}`}
                </Typography>
            </Stack>
        )
    }

    if (!canRun) {
        return (
            <Typography variant="body2" color="text.secondary">
                {roleReason ?? "Checks can be run while the loading window is open and the load is not final."}
            </Typography>
        )
    }

    const warnings = report?.checks.filter(check => check.kind === "SOFT" && !check.passed) ?? []

    return (
        <Stack spacing={1.5}>
            <Stack direction="row" spacing={2} sx={{alignItems: "center"}}>
                <Button variant="outlined" disabled={isFetching} onClick={() => runChecks()}>
                    {isFetching ? "Checking..." : "Run checks"}
                </Button>
                <Button variant="contained" disabled={isFetching || !report?.allHardChecksPassed} onClick={() => setIsDeclaring(true)}>
                    Declare final
                </Button>
                <Typography variant="body2" color="text.secondary">
                    The checks also run after every change to the load.
                </Typography>
            </Stack>
            {isLoading && <LinearProgress/>}
            {errorMessage && <LoadError message={errorMessage} onRetry={() => runChecks()}/>}
            {report && (
                <>
                    <Alert severity={report.allHardChecksPassed ? "success" : "error"}>
                        {report.allHardChecksPassed
                            ? "All hard checks passed: the load can be declared final."
                            : "Some hard checks failed: the load cannot be declared final."}
                    </Alert>
                    <Stack spacing={1}>
                        {report.checks.map(check => (
                            <Stack key={check.name} spacing={0.5}>
                                <Stack direction="row" spacing={1} sx={{alignItems: "center"}}>
                                    {statusChip(check)}
                                    <Typography sx={{fontWeight: "bold"}}>{check.name}</Typography>
                                    <Chip size="small" variant="outlined" label={check.kind}/>
                                </Stack>
                                {check.failureReason && (
                                    <Typography variant="body2" color="text.secondary" sx={{pl: 1}}>
                                        {check.failureReason}
                                    </Typography>
                                )}
                                {check.findings.length > 0 && (
                                    <Stack direction="row" spacing={0.5} useFlexGap sx={{flexWrap: "wrap", pl: 1}}>
                                        {check.findings.map(finding => (
                                            <Chip key={`${finding.role}-${finding.position}`} size="small" clickable
                                                  color={findingRoleColors[finding.role]}
                                                  variant={finding.position === selectedPosition ? "filled" : "outlined"}
                                                  label={`${finding.position} · ${finding.uldCode} · ${findingRoleLabels[finding.role]}`}
                                                  onClick={() => onToggle(finding.position)}/>
                                        ))}
                                    </Stack>
                                )}
                            </Stack>
                        ))}
                    </Stack>
                </>
            )}
            <DeclareFinalDialog load={load} warnings={warnings} isOpen={isDeclaring} onClose={() => setIsDeclaring(false)}/>
        </Stack>
    )
}
