import { Container, Row, Col, Card, Button } from "react-bootstrap";
import {
  FaBookOpen,
  FaUniversity,
  FaGlobeAsia,
  FaLeaf,
  FaChartLine,
  FaNewspaper,
  FaClock,
  FaFilePdf,
} from "react-icons/fa";

import SearchBar from "../components/SearchBar";
import SubjectCard from "../components/SubjectCard";
import PDFCard from "../components/PDFCard";

function Home() {
  return (
    <>
      {/* Hero Section */}

      <section className="hero-section">

        <Container>

          <Row className="align-items-center">

            <Col lg={6}>

              <h1 className="hero-title">

                Crack UPSC with

                <span> CivilSphere</span>

              </h1>

              <p className="hero-text">

                One platform for Current Affairs,
                NCERTs, Constitution, History,
                Geography, Economy, Mock Tests,
                Notes and Previous Year Papers.

              </p>

              <Button
                size="lg"
                className="hero-btn"
              >
                Start Learning
              </Button>

            </Col>

            <Col lg={6}>

              <img
                src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=900"
                alt="Study"
                className="hero-image"
              />

            </Col>

          </Row>

        </Container>

      </section>

      {/* Search */}

      <Container className="mt-5">

        <SearchBar />

      </Container>

      {/* Stats */}

      <Container className="mt-5">

        <Row>

          <Col md={3}>

            <Card className="stats-card">

              <FaBookOpen className="stats-icon" />

              <h2>1000+</h2>

              <p>Study Notes</p>

            </Card>

          </Col>

          <Col md={3}>

            <Card className="stats-card">

              <FaFilePdf className="stats-icon" />

              <h2>500+</h2>

              <p>PDF Resources</p>

            </Card>

          </Col>

          <Col md={3}>

            <Card className="stats-card">

              <FaClock className="stats-icon" />

              <h2>365</h2>

              <p>Daily Updates</p>

            </Card>

          </Col>

          <Col md={3}>

            <Card className="stats-card">

              <FaNewspaper className="stats-icon" />

              <h2>100+</h2>

              <p>Current Affairs</p>

            </Card>

          </Col>

        </Row>

      </Container>

      {/* Subjects */}

      <Container className="mt-5">

        <h2 className="section-title">

          Explore Subjects

        </h2>

        <Row>

          <Col md={4}>

            <SubjectCard

              subject="Polity"

              description="Constitution, Articles, Amendments"

              icon={<FaUniversity />}

              link="/constitution"

            />

          </Col>

          <Col md={4}>

            <SubjectCard

              subject="History"

              description="Ancient, Medieval & Modern"

              icon={<FaBookOpen />}

              link="/history"

            />

          </Col>

          <Col md={4}>

            <SubjectCard

              subject="Geography"

              description="Indian & World Geography"

              icon={<FaGlobeAsia />}

              link="/geography"

            />

          </Col>

          <Col md={4}>

            <SubjectCard

              subject="Economy"

              description="Budget, RBI, GDP"

              icon={<FaChartLine />}

              link="/economy"

            />

          </Col>

          <Col md={4}>

            <SubjectCard

              subject="Environment"

              description="Ecology & Biodiversity"

              icon={<FaLeaf />}

              link="/environment"

            />

          </Col>

          <Col md={4}>

            <SubjectCard

              subject="Current Affairs"

              description="Daily News & Editorial"

              icon={<FaNewspaper />}

              link="/current-affairs"

            />

          </Col>

        </Row>

      </Container>

      {/* PDFs */}

      <Container className="mt-5">

        <h2 className="section-title">

          Latest PDFs

        </h2>

        <Row>

          <Col md={4}>

            <PDFCard

              title="Current Affairs July 2026"

              description="Monthly Compilation"

              subjectId="current-affairs"

              chapterId="monthly-compilation"

            />

          </Col>

          <Col md={4}>

            <PDFCard

              title="Indian Constitution"

              description="Complete Constitution"

              subjectId="constitution"

              chapterId="articles-1-395"

            />

          </Col>

          <Col md={4}>

            <PDFCard

              title="Important Wars"

              description="Battle Notes"

              subjectId="history"

              chapterId="important-wars"

            />

          </Col>

        </Row>

      </Container>

      {/* Quote */}

      <section className="quote-section">

        <Container>

          <h2>

            "Dream is not what you see in sleep,

            Dream is something that doesn't let you sleep."

          </h2>

          <p>

            — Dr. A. P. J. Abdul Kalam

          </p>

        </Container>

      </section>

      {/* CTA */}

      <section className="cta-section">

        <Container>

          <h2>

            Begin Your UPSC Journey Today

          </h2>

          <p>

            Learn smarter with organized notes,
            quizzes, PDFs and current affairs.

          </p>

          <Button size="lg">

            Get Started

          </Button>

        </Container>

      </section>

    </>
  );
}

export default Home;