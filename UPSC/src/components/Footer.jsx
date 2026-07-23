import { Container, Row, Col } from "react-bootstrap";
import {
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaGithub,
  FaEnvelope,
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer">

      <Container>

        <Row>

          {/* Logo & About */}

          <Col md={4} className="footer-section">

            <h3 className="footer-logo">
              CivilSphere
            </h3>

            <p>
              CivilSphere is your all-in-one UPSC preparation
              platform offering notes, current affairs,
              quizzes, previous year papers, PDFs and
              comprehensive study resources.
            </p>

          </Col>

          {/* Quick Links */}

          <Col md={4} className="footer-section">

            <h4>Quick Links</h4>

            <ul className="footer-links">

              <li>Home</li>

              <li>Current Affairs</li>

              <li>Constitution</li>

              <li>History</li>

              <li>Mock Tests</li>

              <li>Downloads</li>

            </ul>

          </Col>

          {/* Contact */}

          <Col md={4} className="footer-section">

            <h4>Contact</h4>

            <p>

              <FaEnvelope />

              support@civilsphere.com

            </p>

            <div className="social-icons">

              <FaFacebook />

              <FaInstagram />

              <FaLinkedin />

              <FaGithub />

            </div>

          </Col>

        </Row>

        <hr />

        <div className="copyright">

          © 2026 CivilSphere | Prepare • Practice • Prevail

        </div>

      </Container>

    </footer>
  );
}

export default Footer;