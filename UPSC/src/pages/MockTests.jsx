import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import {
  FaClipboardList,
  FaClock,
  FaAward,
  FaPlayCircle,
} from "react-icons/fa";

function MockTests() {
  const [tests, setTests] = useState([
    {
      id: "constitution-test",
      title: "Indian Constitution Test",
      questionsCount: 5,
      time: "10 Minutes",
      level: "Medium",
      subject: "Polity",
    },
    {
      id: "history-test",
      title: "Modern History Test",
      questionsCount: 5,
      time: "10 Minutes",
      level: "Hard",
      subject: "History",
    },
    {
      id: "environment-test",
      title: "Environment & Ecology",
      questionsCount: 5,
      time: "10 Minutes",
      level: "Medium",
      subject: "Environment",
    },
    {
      id: "geography-test",
      title: "Geography Mega Test",
      questionsCount: 5,
      time: "10 Minutes",
      level: "Hard",
      subject: "Geography",
    },
  ]);

  useEffect(() => {
    fetch("/api/tests")
      .then((res) => {
        if (res.ok) return res.json();
        throw new Error("API error");
      })
      .then((data) => {
        if (Array.isArray(data)) {
          setTests(
            data.map((item) => ({
              id: item.id,
              title: item.title,
              questionsCount: item.questionsCount,
              time: item.time,
              level: item.id === "history-test" || item.id === "geography-test" ? "Hard" : "Medium",
              subject: item.subject,
            }))
          );
        }
      })
      .catch((err) => console.log("Using static fallback for mock tests: ", err));
  }, []);

  return (
    <>
      {/* Hero Section */}

      <section className="mock-hero">
        <Container>
          <h1>UPSC Mock Test Series</h1>

          <p>
            Practice with UPSC-standard questions and analyze your preparation.
          </p>
        </Container>
      </section>

      {/* Dashboard */}

      <Container className="mt-5">
        <Row>
          <Col md={4}>
            <Card className="dashboard-card">
              <FaClipboardList className="dashboard-icon" />

              <h2>{tests.length} Active</h2>

              <p>Mock Tests Available</p>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="dashboard-card">
              <FaAward className="dashboard-icon" />

              <h2>{tests.reduce((acc, curr) => acc + curr.questionsCount, 0)}</h2>

              <p>Practice Questions</p>
            </Card>
          </Col>

          <Col md={4}>
            <Card className="dashboard-card">
              <FaClock className="dashboard-icon" />

              <h2>24×7</h2>

              <p>Available Anytime</p>
            </Card>
          </Col>
        </Row>
      </Container>

      {/* Tests */}

      <Container className="mt-5 mb-5">

        <h2 className="section-title">
          Available Mock Tests
        </h2>

        <Row>

          {tests.map((test) => (

            <Col lg={4} md={6} key={test.id}>

              <Card className="mock-card">

                <Card.Body>

                  <h4 className="mock-title">
                    {test.title}
                  </h4>

                  <p className="mock-subject">
                    {test.subject}
                  </p>

                  <hr />

                  <div className="test-info">

                    <div className="info-box">

                      <span>📝 Questions</span>

                      <strong>{test.questionsCount}</strong>

                    </div>

                    <div className="info-box">

                      <span>⭐ Marks</span>

                      <strong>{test.questionsCount * 2}</strong>

                    </div>

                    <div className="info-box">

                      <span>⏱ Duration</span>

                      <strong>{test.time}</strong>

                    </div>

                    <div className="info-box">

                      <span>🎯 Difficulty</span>

                      <strong>{test.level}</strong>

                    </div>

                    <div className="info-box">

                      <span>❌ Negative</span>

                      <strong>-0.66</strong>

                    </div>

                    <div className="info-box">

                      <span>📚 Subject</span>

                      <strong>{test.subject}</strong>

                    </div>

                  </div>

                  <Button 
                    as={Link} 
                    to={`/test/${test.id}`} 
                    className="start-btn w-100"
                  >

                    <FaPlayCircle style={{ marginRight: "8px" }} />

                    Start Test

                  </Button>

                </Card.Body>

              </Card>

            </Col>

          ))}

        </Row>

      </Container>

    </>
  );
}

export default MockTests;