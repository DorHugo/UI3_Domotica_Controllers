import './App.css'
import axios from "axios";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {BrowserRouter, Route, Routes} from "react-router";
import {InlogPage} from "./pages/LogIn.tsx";
import {FloorsPage} from "./pages/floorsPage.tsx";
import {FloorManager} from "./pages/floorManager.tsx";
import 'bootstrap/dist/css/bootstrap.min.css';


axios.defaults.baseURL = "http://localhost:3001/";

function App() {
    const queryClient = new QueryClient()
    return (
        <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <Routes>
                    <Route path="/loginPage" element={<InlogPage/>}></Route>
                    <Route path="/" element={<InlogPage/>}></Route>
                    <Route path="/admin/floors" element={<FloorsPage/>}></Route>
                    <Route path="/admin/floor/:id" element={<FloorManager/>}></Route>
                </Routes>
            </BrowserRouter>
        </QueryClientProvider>)
}

export default App