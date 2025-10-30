import {AppBar, Box, Button, IconButton, Toolbar, Typography} from "@mui/material";
import { Link } from "react-router-dom";



export function NavBar(){
    return(
        <Box sx={{ flexGrow: 1 }}>
            <AppBar position="static">
                <Toolbar>
                    <IconButton
                        size="large"
                        edge="start"
                        color="inherit"
                        aria-label="menu"
                        sx={{ mr: 2 }}
                    >
                    </IconButton>
                    <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
                        Domotica Controller
                    </Typography>
                    <Button color="inherit" component={Link} to="/admin/floors">
                        Floors
                    </Button>
                    <Button color="inherit" component={Link} to="/admin/rooms">
                        Rooms
                    </Button>
                    <Button color="inherit" component={Link} to="/admin/controllers">
                        Controllers
                    </Button>
                    <Button color="inherit" component={Link} to="/admin/scenes">
                        Scenes
                    </Button>
                    <Button color="inherit" component={Link} to="/loginPage">
                        Change Login
                    </Button>
                </Toolbar>
            </AppBar>
        </Box>
    )
}