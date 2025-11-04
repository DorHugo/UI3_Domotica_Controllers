// components/Navigation/Navbar.tsx
import { Link } from "react-router-dom";
import { Container, Nav, Navbar } from 'react-bootstrap';
import { AccountType } from "../../model/User/AccountType.ts";
import { IconButton } from '@mui/material';
import { Brightness4, Brightness7 } from '@mui/icons-material';
import { useUser } from "../../hooks/useUser.ts";
import { useColorScheme } from '@mui/material/styles';

export function NavBar() {
    const { role, setRole } = useUser();
    const { mode, setMode } = useColorScheme();

    const changeRole = (newRole: AccountType) => {
        setRole(newRole);
    }

    const logout = () => {
        setRole(null);
    }

    const toggleDarkMode = () => {
        setMode(mode === 'light' ? 'dark' : 'light');
    }

    return (
        <Navbar bg="primary" variant="dark" expand="lg" className="mb-3">
            <Container fluid>
                <Navbar.Brand as={Link} to="/">
                    Domotica Controller
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
                        {/* Dark Mode Toggle */}
                        <Nav.Item className="d-flex align-items-center px-2">
                            <IconButton
                                onClick={toggleDarkMode}
                                color="inherit"
                                aria-label="toggle dark mode"
                                sx={{ color: 'white' }}
                            >
                                {mode === 'dark' ? <Brightness7 /> : <Brightness4 />}
                            </IconButton>
                        </Nav.Item>

                        {!role && (
                            <>
                                <Nav.Link onClick={() => changeRole(AccountType.Admin)}>
                                    Login as Admin
                                </Nav.Link>
                                <Nav.Link onClick={() => changeRole(AccountType.User)}>
                                    Login as User
                                </Nav.Link>
                            </>
                        )}

                        {role === AccountType.Admin && (
                            <>
                                <Nav.Link as={Link} to="/admin/floors">
                                    Floors
                                </Nav.Link>
                                <Nav.Link as={Link} to="/admin/rooms">
                                    Rooms
                                </Nav.Link>
                                <Nav.Link as={Link} to="/admin/controllers">
                                    Controllers
                                </Nav.Link>
                                <Nav.Link as={Link} to="/admin/scenes">
                                    Scenes
                                </Nav.Link>
                            </>
                        )}

                        {role === AccountType.User && (
                            <>
                                <Nav.Link as={Link} to="/user/dashboard">
                                    Dashboard
                                </Nav.Link>
                            </>
                        )}

                        {role && (
                            <Nav.Link onClick={logout}>
                                Logout ({role})
                            </Nav.Link>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}