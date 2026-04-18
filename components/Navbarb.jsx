import { Navbar, Container, Nav,} from "react-bootstrap";
import Link from "next/link";
// import NavbarBrand from "react-bootstrap";
// import NavDropdown from 'react-bootstrap/NavDropdown'

function Navbarb() {
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container>
        <Navbar href="#home">React-Bootstrap</Navbar>
        <Navbar aria-controls="basic-navbar-nav" />
        <Navbar id="basic-navbar-nav">
          <Nav className="me-auto">
            <Link href="/">Home</Link>
            <Link href="/blog">Blog</Link>
          </Nav>
        </Navbar>
      </Container>
    </Navbar>
  );
}

export default Navbarb;