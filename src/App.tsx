import {QueryClient, QueryClientProvider} from "@tanstack/react-query"
import {ReactQueryDevtools} from "@tanstack/react-query-devtools"
import {BrowserRouter, Navigate, Route, Routes} from "react-router"
import {createTheme, CssBaseline, ThemeProvider, type Theme} from "@mui/material"
import {AppHeader} from "./components/AppHeader.tsx"
import {RouteGuard} from "./components/RouteGuard.tsx"
import {SecurityContextProvider} from "./context/SecurityContextProvider.tsx"
import {FlightDetailPage} from "./pages/FlightDetailPage.tsx"
import {FlightListPage} from "./pages/FlightListPage.tsx"
import {LoadPage} from "./pages/LoadPage.tsx"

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
                <SecurityContextProvider>
                    <BrowserRouter>
                        <AppHeader/>
                        <Routes>
                            <Route path="/flights/:flightNumber/:date/:departureAirport/load" element={<RouteGuard><LoadPage/></RouteGuard>}/>
                            <Route path="/flights/:flightNumber/:date/:departureAirport" element={<RouteGuard><FlightDetailPage/></RouteGuard>}/>
                            <Route path="/flights" element={<RouteGuard><FlightListPage/></RouteGuard>}/>
                            <Route path="/" element={<Navigate to="/flights"/>}/>
                        </Routes>
                    </BrowserRouter>
                </SecurityContextProvider>
            </ThemeProvider>
            <ReactQueryDevtools/>
        </QueryClientProvider>
    )
}

export default App
