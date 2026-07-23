import { Link } from "react-router-dom";
import { Navbar, Nav, Container, NavDropdown, Button } from "react-bootstrap";
import { FaGraduationCap, FaUserCircle } from "react-icons/fa";

function NavigationBar() {
  return (
    <Navbar
      expand="lg"
      bg="light"
      variant="light"
      sticky="top"
      className="shadow-sm custom-navbar"
    >
      <Container>

        {/* Logo */}

        <Navbar.Brand as={Link} to="/" className="logo">

          <FaGraduationCap className="logo-icon" />

          <span>CivilSphere</span>

        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" />

        <Navbar.Collapse id="basic-navbar-nav">

          <Nav className="me-auto">

            <Nav.Link as={Link} to="/">
              Home
            </Nav.Link>

            <NavDropdown title="Subjects">

              <NavDropdown.Item as={Link} to="/constitution">
                Constitution
              </NavDropdown.Item>

              <NavDropdown.Item as={Link} to="/history">
                History
              </NavDropdown.Item>

              <NavDropdown.Item as={Link} to="/geography">
                Geography
              </NavDropdown.Item>

              <NavDropdown.Item as={Link} to="/economy">
                Economy
              </NavDropdown.Item>

              <NavDropdown.Item as={Link} to="/environment">
                Environment
              </NavDropdown.Item>

              <NavDropdown.Item as={Link} to="/science-tech">
                Science & Technology
              </NavDropdown.Item>

              <NavDropdown.Item
                as={Link}
                to="/international-relations"
              >
                International Relations
              </NavDropdown.Item>

            </NavDropdown>

            <Nav.Link as={Link} to="/current-affairs">
              Current Affairs
            </Nav.Link>

            <Nav.Link as={Link} to="/mock-tests">
              Mock Tests
            </Nav.Link>

            <Nav.Link as={Link} to="/downloads">
              Downloads
            </Nav.Link>

            <Nav.Link as={Link} to="/about">
              About
            </Nav.Link>

            <Nav.Link as={Link} to="/contact">
              Contact
            </Nav.Link>

          </Nav>

          <Button
            variant="warning"
            className="login-btn"
          >
            <FaUserCircle /> Login
          </Button>

        </Navbar.Collapse>

      </Container>
    </Navbar>
  );
}

export default NavigationBar;