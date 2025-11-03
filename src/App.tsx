import './App.css'
import axios from "axios";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {BrowserRouter, Route, Routes} from "react-router";
import {InlogPage} from "./pages/LogIn.tsx";
import {FloorsPage} from "./pages/Floor/floorsPage.tsx";
import {FloorManager} from "./pages/Floor/floorManager.tsx";
import 'bootstrap/dist/css/bootstrap.min.css';
import {RoomManager} from "./pages/Room/roomManager.tsx";
import { NavBar} from "./components/Navigation/Navbar.tsx";
import {RoomsPage} from "./pages/Room/RoomsPage.tsx";
import {ControllersPage} from "./pages/Controller/controllersPage.tsx";
import {ScenesPage} from "./pages/Scene/ScenesPage.tsx";
import {AddScenePage} from "./pages/Scene/AddScenePage.tsx";
import {EditScenePage} from "./pages/Scene/EditScenePage.tsx";
import {Canvas3d} from "./components/3d/Canvas.tsx";
import {UserDashboard} from "./pages/User/UserDashboard.tsx";
import {AddUserScenePage} from "./pages/User/addUserScene.tsx";
import {UpdateUserScenePage} from "./pages/User/updateUserScene.tsx";


axios.defaults.baseURL = "http://localhost:3001/";

function App() {
    const queryClient = new QueryClient()
    return (

            <QueryClientProvider client={queryClient}>
            <BrowserRouter>
                <NavBar/>
                <Routes>
                    <Route path="/loginPage" element={<Canvas3d/>}></Route>
                    <Route path="/" element={<InlogPage/>}></Route>
                    <Route path="/admin/floors" element={<FloorsPage/>}></Route>
                    <Route path="/admin/rooms" element={<RoomsPage/>}></Route>
                    <Route path="/admin/scenes" element={<ScenesPage/>}></Route>
                    <Route path="/admin/scene/add" element={<AddScenePage/>}></Route>
                    <Route path="/admin/scene/edit/:id" element={<EditScenePage/>}></Route>
                    <Route path="/admin/controllers" element={<ControllersPage/>}></Route>
                    <Route path="/admin/floor/:id" element={<FloorManager/>}></Route>
                    <Route path="/admin/floor/:id/room/:roomid" element={<RoomManager/>}></Route>
                    <Route path="/user/dashboard" element={<UserDashboard/>}></Route>
                    <Route path="/user/scene/add" element={<AddUserScenePage/>}></Route>
                    <Route path="/user/scene/update/:id" element={<UpdateUserScenePage/>}></Route>
                </Routes>
            </BrowserRouter>
        </QueryClientProvider>
        )
}

export default App