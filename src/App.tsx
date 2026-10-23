import axios from "axios"
import {QueryClient, QueryClientProvider} from "@tanstack/react-query"
import {ReactQueryDevtools} from "@tanstack/react-query-devtools"
import {BrowserRouter, Navigate, Route, Routes} from "react-router"
import {AppHeader} from "./components/AppHeader.tsx"
import {CurrentUserProvider} from "./context/CurrentUserProvider.tsx"
import {FlightDetailPage} from "./pages/FlightDetailPage.tsx"
import {FlightListPage} from "./pages/FlightListPage.tsx"

axios.defaults.baseURL = "http://localhost:8080"
const queryClient = new QueryClient()

function App() {
    return (
        <QueryClientProvider client={queryClient}>
            <CurrentUserProvider>
                <BrowserRouter>
                    <AppHeader/>
                    <Routes>
                        <Route path="/flights/:flightNumber/:date/:departureAirport" element={<FlightDetailPage/>}/>
                        <Route path="/flights" element={<FlightListPage/>}/>
                        <Route path="/" element={<Navigate to="/flights"/>}/>
                    </Routes>
                </BrowserRouter>
            </CurrentUserProvider>
            <ReactQueryDevtools/>
        </QueryClientProvider>
    )
}

export default App
