import { Link } from "react-router-dom";
import { Navbar, Nav, Container } from 'react-bootstrap';



export function NavBar(){
    return(
        <Navbar bg="primary" variant="dark" expand="lg" className="mb-3">
            <Container fluid>
                <Navbar.Brand as={Link} to="/">
                    Domotica Controller
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="ms-auto">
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
                        <Nav.Link as={Link} to="/loginPage">
                            Change Login
                        </Nav.Link>
                    </Nav>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    )
}