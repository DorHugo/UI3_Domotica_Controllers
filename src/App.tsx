// App.tsx
import './App.css'
import axios from "axios";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {BrowserRouter, Route, Routes} from "react-router";
import 'bootstrap/dist/css/bootstrap.min.css';
import {NavBar} from "./components/Navigation/Navbar.tsx";
import {ThemeProvider} from "@mui/material/styles";
import {CssBaseline} from "@mui/material";
import {theme} from "./theme/theme.ts";
import {UserProvider} from "./services/userProvider.tsx";
import {FloorsPage} from "./pages/Floor/floorsPage.tsx";
import {ScenesPage} from "./pages/Scene/ScenesPage.tsx";
import {RoomsPage} from "./pages/Room/RoomsPage.tsx";
import {AddScenePage} from "./pages/Scene/AddScenePage.tsx";
import {EditScenePage} from "./pages/Scene/EditScenePage.tsx";
import {FloorManager} from "./pages/Floor/floorManager.tsx";
import {RoomManager} from "./pages/Room/roomManager.tsx";
import {UserDashboard} from "./pages/User/UserDashboard.tsx";
import {AddUserScenePage} from "./pages/User/addUserScene.tsx";
import {UpdateUserScenePage} from "./pages/User/updateUserScene.tsx";
import {ControllersPage} from "./pages/Controller/controllersPage.tsx";

axios.defaults.baseURL = "http://localhost:3001/";

function App() {
    const queryClient = new QueryClient();

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            <UserProvider>
                <QueryClientProvider client={queryClient}>
                    <BrowserRouter>
                        <NavBar />
                        <Routes>
                            <Route path="/admin/floors" element={<FloorsPage />} />
                            <Route path="/admin/rooms" element={<RoomsPage />} />
                            <Route path="/admin/scenes" element={<ScenesPage />} />
                            <Route path="/admin/scene/add" element={<AddScenePage />} />
                            <Route path="/admin/scene/edit/:id" element={<EditScenePage />} />
                            <Route path="/admin/controllers" element={<ControllersPage />} />
                            <Route path="/admin/floor/:id" element={<FloorManager />} />
                            <Route path="/admin/floor/:id/room/:roomid" element={<RoomManager />} />
                            <Route path="/user/dashboard" element={<UserDashboard />} />
                            <Route path="/user/scene/add" element={<AddUserScenePage />} />
                            <Route path="/user/scene/update/:id" element={<UpdateUserScenePage />} />
                        </Routes>
                    </BrowserRouter>
                </QueryClientProvider>
            </UserProvider>
        </ThemeProvider>
    );
}

export default App;
