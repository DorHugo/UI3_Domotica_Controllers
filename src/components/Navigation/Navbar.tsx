import {Link} from "react-router-dom";
import {Container, Nav, Navbar} from 'react-bootstrap';
import {useState} from "react";
import { AccountType} from "../../model/User/Account.ts";


export function NavBar(){
    const [currentRole, setCurrentRole] = useState<AccountType | null>(null);

    const changeRole = (role: AccountType) => {
        setCurrentRole(role);
    }

    const logout = () => {
        setCurrentRole(null);
    }

    return(
        <Navbar bg="primary" variant="dark" expand="lg" className="mb-3">
            <Container fluid>
                <Navbar.Brand as={Link} to="/">
                    Domotica Controller
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
                        {!currentRole && (
                            <>
                                <Nav.Link onClick={() => changeRole(AccountType.Admin)}>
                                    Login as Admin
                                </Nav.Link>
                                <Nav.Link onClick={() => changeRole(AccountType.User)}>
                                    Login as User
                                </Nav.Link>
                            </>
                        )}

                        {currentRole === AccountType.Admin && (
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

                        {currentRole === AccountType.User && (
                            <>
                                <Nav.Link as={Link} to="/user/dashboard">
                                    Dashboard
                                </Nav.Link>
                            </>
                        )}

                        {currentRole && (
                            <Nav.Link onClick={logout}>
                                Logout ({currentRole})
                            </Nav.Link>
                        )}
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}