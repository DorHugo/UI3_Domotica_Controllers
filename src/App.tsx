import './App.css'
import axios from "axios";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {BrowserRouter, Route, Routes} from "react-router";
import {InlogPage} from "./pages/Inlog.tsx";


axios.defaults.baseURL = "http://localhost:5173/";

function App() {
    const queryClient = new QueryClient()
    return (
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <Routes>
                    <Route path="/loginPage" element={<InlogPage/>}></Route>
                </Routes>
            </BrowserRouter>
        </QueryClientProvider>)
}

export default App