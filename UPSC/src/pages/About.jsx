import { Container, Row, Col, Card, Button } from "react-bootstrap";
import {
  FaBullseye,
  FaEye,
  FaBookReader,
  FaUsers,
  FaUniversity,
  FaGlobe,
} from "react-icons/fa";

function About() {
  return (
    <>
      {/* Hero */}

      <section className="about-hero">

        <Container>

          <h1>About CivilSphere</h1>

          <p>
            Your Complete UPSC Learning Companion
          </p>

        </Container>

      </section>

      {/* About */}

      <Container className="mt-5 mb-5">

        <Row className="align-items-center">

          <Col lg={6}>

            <img
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=900"
              alt="Students"
              className="about-image"
            />

          </Col>

          <Col lg={6}>

            <h2>Who We Are?</h2>

            <p className="about-text">

              CivilSphere is an all-in-one learning platform specially
              designed for UPSC and Civil Services aspirants.

              Our aim is to provide quality study material,
              Constitution Articles, Current Affairs,
              NCERT Notes, Previous Year Questions,
              Important Wars, Mock Tests and PDF resources
              at one place.

            </p>

            <Button className="about-btn">
              Start Learning
            </Button>

          </Col>

        </Row>

      </Container>

      {/* Mission Vision */}

      <Container className="mb-5">

        <Row>

          <Col md={6}>

            <Card className="about-card">

              <FaBullseye className="about-icon"/>

              <h3>Our Mission</h3>

              <p>

                To make UPSC preparation
                simple, organized and accessible
                for every aspirant.

              </p>

            </Card>

          </Col>

          <Col md={6}>

            <Card className="about-card">

              <FaEye className="about-icon"/>

              <h3>Our Vision</h3>

              <p>

                To become India's most trusted
                digital learning platform
                for Civil Services preparation.

              </p>

            </Card>

          </Col>

        </Row>

      </Container>

      {/* Why Choose */}

      <section className="why-section">

        <Container>

          <h2 className="section-title">
            Why Choose CivilSphere?
          </h2>

          <Row>

            <Col md={4}>

              <Card className="feature-card">

                <FaBookReader className="feature-icon"/>

                <h4>Premium Notes</h4>

                <p>

                  Well-organized notes
                  for every UPSC subject.

                </p>

              </Card>

            </Col>

            <Col md={4}>

              <Card className="feature-card">

                <FaUniversity className="feature-icon"/>

                <h4>Constitution</h4>

                <p>

                  Complete Articles,
                  Amendments and Schedules.

                </p>

              </Card>

            </Col>

            <Col md={4}>

              <Card className="feature-card">

                <FaGlobe className="feature-icon"/>

                <h4>Daily Current Affairs</h4>

                <p>

                  Stay updated with
                  daily important events.

                </p>

              </Card>

            </Col>

          </Row>

        </Container>

      </section>

      {/* Stats */}

      <Container className="mt-5 mb-5">

        <Row>

          <Col md={3}>

            <Card className="stats-card">

              <h2>250+</h2>

              <p>Mock Tests</p>

            </Card>

          </Col>

          <Col md={3}>

            <Card className="stats-card">

              <h2>1000+</h2>

              <p>PDF Notes</p>

            </Card>

          </Col>

          <Col md={3}>

            <Card className="stats-card">

              <h2>395</h2>

              <p>Constitution Articles</p>

            </Card>

          </Col>

          <Col md={3}>

            <Card className="stats-card">

              <h2>5000+</h2>

              <p>Practice Questions</p>

            </Card>

          </Col>

        </Row>

      </Container>

      {/* CTA */}

      <section className="about-cta">

        <Container>

          <FaUsers className="cta-icon"/>

          <h2>

            Join Thousands of UPSC Aspirants

          </h2>

          <p>

            Learn • Practice • Succeed

          </p>

          <Button className="hero-btn">

            Get Started

          </Button>

        </Container>

      </section>

    </>
  );
}

export default About;