import axios from "axios"
import {QueryClient, QueryClientProvider} from "@tanstack/react-query"
import {ReactQueryDevtools} from "@tanstack/react-query-devtools"
import {BrowserRouter, Navigate, Route, Routes} from "react-router"
import {createTheme, CssBaseline, ThemeProvider, type Theme} from "@mui/material"
import {AppHeader} from "./components/AppHeader.tsx"
import {CurrentUserProvider} from "./context/CurrentUserProvider.tsx"
import {FlightDetailPage} from "./pages/FlightDetailPage.tsx"
import {FlightListPage} from "./pages/FlightListPage.tsx"
import {LoadPage} from "./pages/LoadPage.tsx"

axios.defaults.baseURL = "http://localhost:8080"
const queryClient = new QueryClient()

const theme: Theme = createTheme({
    colorSchemes: {
        dark: true,
        light: true,
    },
})

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <ThemeProvider theme={theme}>
                <CssBaseline/>
                <CurrentUserProvider>
                    <BrowserRouter>
                        <AppHeader/>
                        <Routes>
                            <Route path="/flights/:flightNumber/:date/:departureAirport/load" element={<LoadPage/>}/>
                            <Route path="/flights/:flightNumber/:date/:departureAirport" element={<FlightDetailPage/>}/>
                            <Route path="/flights" element={<FlightListPage/>}/>
                            <Route path="/" element={<Navigate to="/flights"/>}/>
                        </Routes>
                    </BrowserRouter>
                </CurrentUserProvider>
            </ThemeProvider>
            <ReactQueryDevtools/>
        </QueryClientProvider>
    )
}

export default App
