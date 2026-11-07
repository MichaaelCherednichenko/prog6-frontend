import {useState} from "react"
import {Button, MenuItem, Stack, TextField} from "@mui/material"
import type {FlightFilter} from "../model/FlightFilter.ts"

interface FlightFiltersProps {
    filter: FlightFilter
    onSearch: (filter: FlightFilter) => void
}

export function FlightFilters({filter, onSearch}: FlightFiltersProps) {
    const [draft, setDraft] = useState<FlightFilter>(filter)

    function handleChange(field: keyof FlightFilter, value: string) {
        setDraft({...draft, [field]: value})
    }

    return (
        <form onSubmit={event => {
            event.preventDefault()
            onSearch(draft)
        }}>
            <Stack direction="row" spacing={2} useFlexGap sx={{flexWrap: "wrap"}}>
                <TextField size="small" label="Flight number" sx={{width: 150}} value={draft.flightNumber} onChange={event => handleChange("flightNumber", event.target.value)}/>
                <TextField size="small" type="date" label="Date" value={draft.date} onChange={event => handleChange("date", event.target.value)} slotProps={{inputLabel: {shrink: true}}} sx={{width: 160}}/>
                <TextField size="small" label="Departure airport" placeholder="e.g. BRU" sx={{width: 150}} value={draft.departureAirport}
                           onChange={event => handleChange("departureAirport", event.target.value.toUpperCase())}
                           slotProps={{inputLabel: {shrink: true}, htmlInput: {maxLength: 3}}}/>
                <TextField size="small" label="Arrival airport" placeholder="e.g. ATH" sx={{width: 150}} value={draft.arrivalAirport}
                           onChange={event => handleChange("arrivalAirport", event.target.value.toUpperCase())}
                           slotProps={{inputLabel: {shrink: true}, htmlInput: {maxLength: 3}}}/>
                <TextField select size="small" label="State" value={draft.status} onChange={event => handleChange("status", event.target.value)} sx={{width: 150}}>
                    <MenuItem value="">Any</MenuItem>
                    <MenuItem value="SCHEDULED">SCHEDULED</MenuItem>
                    <MenuItem value="DEPARTED">DEPARTED</MenuItem>
                    <MenuItem value="LANDED">LANDED</MenuItem>
                </TextField>
                <Button type="submit" variant="contained">Search</Button>
            </Stack>
        </form>
    )
}
