'use client'
import { Container, Nav, Navbar as BSNavbar, Button } from 'react-bootstrap';

function Navbar() {
    return (
        <BSNavbar expand="lg" fixed="top" className="navbar-glass" variant="dark">
            <Container>
                <BSNavbar.Brand href="#" className="fs-2 fw-bold text-white d-flex align-items-center gap-2">
                    LUMIÈRE
                    <span style={{width: '8px', height: '8px', background: '#d4af37', borderRadius: '50%'}}></span>
                </BSNavbar.Brand>
                <BSNavbar.Toggle aria-controls="navbarScroll" className="border-0" />
                <BSNavbar.Collapse id="navbarScroll">
                    <Nav className="mx-auto my-2 my-lg-0">
                        <Nav.Link href="#home" className="nav-link-custom">Home</Nav.Link>
                        <Nav.Link href="#about" className="nav-link-custom">Our Story</Nav.Link>
                        <Nav.Link href="#menu" className="nav-link-custom">The Menu</Nav.Link>
                        <Nav.Link href="#services" className="nav-link-custom">Private Dining</Nav.Link>
                    </Nav>    
                    <Button className="btn-outline-luxury">
                        Reservation
                    </Button>
                </BSNavbar.Collapse>
            </Container>
        </BSNavbar>
    )
}

export default Navbar;