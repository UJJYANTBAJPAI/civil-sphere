import { useState, useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { Container, Row, Col, Card, Button, Alert, Modal } from "react-bootstrap";
import { 
  FaClock, 
  FaCheckCircle, 
  FaTimesCircle, 
  FaChevronLeft, 
  FaChevronRight, 
  FaRedo,
  FaAward,
  FaInfoCircle
} from "react-icons/fa";

function TestRunner() {
  const { testId } = useParams();
  
  const [test, setTest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Test states
  const [currentIdx, setCurrentIdx] = useState(0);
  const [userAnswers, setUserAnswers] = useState({}); // { [questionIdx]: selectedOptionIdx }
  const [visited, setVisited] = useState({ 0: true }); // { [questionIdx]: true }
  const [timeLeft, setTimeLeft] = useState(600); // 10 minutes in seconds
  const [submitted, setSubmitted] = useState(false);
  const [showSubmitModal, setShowSubmitModal] = useState(false);

  const timerRef = useRef(null);

  // Fetch test details from backend API
  useEffect(() => {
    setLoading(true);
    setError(null);
    setSubmitted(false);
    setUserAnswers({});
    setCurrentIdx(0);
    setVisited({ 0: true });

    fetch(`/api/tests/${testId}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Mock test not found on server.");
        }
        return res.json();
      })
      .then((data) => {
        setTest(data);
        setTimeLeft(data.durationSeconds || 600);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading test:", err);
        setError("Failed to connect to the test database. Ensure your backend server is active.");
        setLoading(false);
      });
  }, [testId]);

  // Timer Effect
  useEffect(() => {
    if (loading || error || submitted || !test) return;

    timerRef.current = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timerRef.current);
          handleAutoSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [loading, error, submitted, test]);

  // Track visited questions
  const handleQuestionJump = (index) => {
    setCurrentIdx(index);
    setVisited((prev) => ({ ...prev, [index]: true }));
  };

  const handleNext = () => {
    if (currentIdx < test.questions.length - 1) {
      handleQuestionJump(currentIdx + 1);
    }
  };

  const handlePrev = () => {
    if (currentIdx > 0) {
      handleQuestionJump(currentIdx - 1);
    }
  };

  // Option select
  const selectOption = (optionIndex) => {
    setUserAnswers((prev) => ({
      ...prev,
      [currentIdx]: optionIndex
    }));
  };

  // Clear answer choice
  const clearSelection = () => {
    setUserAnswers((prev) => {
      const updated = { ...prev };
      delete updated[currentIdx];
      return updated;
    });
  };

  const handleAutoSubmit = () => {
    setSubmitted(true);
    setShowSubmitModal(false);
  };

  const handleSubmitConfirm = () => {
    setSubmitted(true);
    setShowSubmitModal(false);
    if (timerRef.current) clearInterval(timerRef.current);
  };

  // Format time (MM:SS)
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Calculate scores (UPSC standard: +2 for correct, -0.66 for incorrect)
  const calculateResults = () => {
    if (!test) return { correct: 0, incorrect: 0, unanswered: 0, score: 0 };
    
    let correct = 0;
    let incorrect = 0;

    test.questions.forEach((q, idx) => {
      const answer = userAnswers[idx];
      if (answer === undefined) {
        // Unanswered
      } else if (answer === q.correctAnswer) {
        correct += 1;
      } else {
        incorrect += 1;
      }
    });

    const unanswered = test.questions.length - (correct + incorrect);
    const rawScore = (correct * 2) - (incorrect * 0.66);
    const score = Math.round(rawScore * 100) / 100; // Round to 2 decimal places

    return {
      correct,
      incorrect,
      unanswered,
      score,
      maxScore: test.questions.length * 2,
      percentage: Math.round((correct / test.questions.length) * 100)
    };
  };

  const handleRetake = () => {
    setSubmitted(false);
    setUserAnswers({});
    setCurrentIdx(0);
    setVisited({ 0: true });
    setTimeLeft(test ? test.durationSeconds : 600);
  };

  if (loading) {
    return (
      <div className="workspace-loading-screen">
        <div className="spinner"></div>
        <h3>Loading Exam Terminal...</h3>
        <p>Configuring exam regulations and downloading question packets.</p>
      </div>
    );
  }

  if (error || !test) {
    return (
      <Container className="mt-5 mb-5 pt-5 pb-5 text-center">
        <Alert variant="danger" className="shadow p-5 rounded-4">
          <Alert.Heading className="fs-3 mb-3">Exam Terminal Error</Alert.Heading>
          <p className="fs-5 mb-4">{error || "Could not retrieve mock questions."}</p>
          <hr />
          <div className="d-flex justify-content-center gap-3 mt-4">
            <Button as={Link} to="/mock-tests" variant="primary" size="lg">
              Back to Tests
            </Button>
            <Button onClick={() => window.location.reload()} variant="outline-danger" size="lg">
              Try Reconnecting
            </Button>
          </div>
        </Alert>
      </Container>
    );
  }

  const results = submitted ? calculateResults() : null;

  return (
    <div className="exam-workspace">
      {/* Test Header */}
      <header className="exam-header">
        <div className="exam-header-left">
          <Button as={Link} to="/mock-tests" className="exam-exit-btn">
            <FaChevronLeft /> Back to List
          </Button>
          <div className="exam-title-box">
            <span className="exam-badge">{test.subject}</span>
            <h2 className="exam-title-text">{test.title}</h2>
          </div>
        </div>
        
        {!submitted && (
          <div className="exam-header-right">
            <div className={`exam-timer-pill ${timeLeft < 60 ? "timer-warning" : ""}`}>
              <FaClock />
              <span className="timer-count">{formatTime(timeLeft)}</span>
            </div>
            <Button 
              variant="danger" 
              onClick={() => setShowSubmitModal(true)}
              className="exam-submit-btn"
            >
              Submit Exam
            </Button>
          </div>
        )}
      </header>

      {/* Main Workspace */}
      <div className="exam-body">
        {!submitted ? (
          /* ACTIVE EXAM INTERFACE */
          <Container fluid className="p-4">
            <Row className="gy-4">
              {/* Question Screen */}
              <Col lg={8}>
                <Card className="exam-card-question p-4">
                  <Card.Body>
                    <div className="d-flex justify-content-between align-items-center mb-4">
                      <span className="question-count-label">
                        Question {currentIdx + 1} of {test.questions.length}
                      </span>
                      <Button 
                        size="sm" 
                        variant="outline-secondary" 
                        onClick={clearSelection}
                        disabled={userAnswers[currentIdx] === undefined}
                        className="clear-choice-btn"
                      >
                        Clear Selection
                      </Button>
                    </div>

                    <div className="question-text-box mb-4">
                      <h4>{test.questions[currentIdx].question}</h4>
                    </div>

                    <div className="options-list">
                      {test.questions[currentIdx].options.map((opt, oIdx) => {
                        const isSelected = userAnswers[currentIdx] === oIdx;
                        return (
                          <button
                            key={oIdx}
                            onClick={() => selectOption(oIdx)}
                            className={`option-choice-button ${isSelected ? "selected" : ""}`}
                          >
                            <span className="option-letter">
                              {String.fromCharCode(65 + oIdx)}
                            </span>
                            <span className="option-content">{opt}</span>
                          </button>
                        );
                      })}
                    </div>

                    <hr className="mt-5 mb-4" />

                    <div className="d-flex justify-content-between align-items-center">
                      <Button
                        variant="outline-primary"
                        onClick={handlePrev}
                        disabled={currentIdx === 0}
                        className="nav-arrow-btn"
                      >
                        <FaChevronLeft /> Previous
                      </Button>

                      {currentIdx === test.questions.length - 1 ? (
                        <Button
                          variant="danger"
                          onClick={() => setShowSubmitModal(true)}
                          className="nav-arrow-btn submit-card-btn"
                        >
                          Submit Exam
                        </Button>
                      ) : (
                        <Button
                          variant="primary"
                          onClick={handleNext}
                          className="nav-arrow-btn"
                        >
                          Next <FaChevronRight />
                        </Button>
                      )}
                    </div>
                  </Card.Body>
                </Card>
              </Col>

              {/* Sidebar Navigation */}
              <Col lg={4}>
                <Card className="exam-card-sidebar p-3">
                  <Card.Body>
                    <h5 className="sidebar-exam-title">Navigation Grid</h5>
                    <p className="sidebar-exam-desc">Click a box to skip or visit a question directly.</p>
                    
                    <div className="exam-grid mt-4">
                      {test.questions.map((_, index) => {
                        const isCurrent = currentIdx === index;
                        const isAnswered = userAnswers[index] !== undefined;
                        const hasVisited = visited[index];
                        
                        let gridClass = "unvisited";
                        if (isCurrent) gridClass = "active";
                        else if (isAnswered) gridClass = "answered";
                        else if (hasVisited) gridClass = "visited";

                        return (
                          <button
                            key={index}
                            onClick={() => handleQuestionJump(index)}
                            className={`grid-box-cell ${gridClass}`}
                          >
                            {index + 1}
                          </button>
                        );
                      })}
                    </div>

                    <div className="exam-legend mt-4 pt-3 border-top">
                      <div className="legend-row">
                        <span className="legend-dot active"></span>
                        <span>Current Active</span>
                      </div>
                      <div className="legend-row">
                        <span className="legend-dot answered"></span>
                        <span>Answered</span>
                      </div>
                      <div className="legend-row">
                        <span className="legend-dot visited"></span>
                        <span>Skipped / Visited</span>
                      </div>
                      <div className="legend-row">
                        <span className="legend-dot unvisited"></span>
                        <span>Not Visited</span>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Container>
        ) : (
          /* EXAM RESULT REVIEW SCREEN */
          <Container className="p-4 max-width-results-container">
            <Row className="gy-4">
              {/* Score summary Card */}
              <Col md={12}>
                <Card className="results-summary-card text-center p-4">
                  <Card.Body>
                    <FaAward className="results-badge-icon" />
                    <h2 className="results-score-title">Performance Summary</h2>
                    <h1 className="score-percentage-display text-warning mt-2 mb-3">
                      {results.score} <span className="score-denominator">/ {results.maxScore}</span>
                    </h1>

                    <Row className="mt-4 gy-3">
                      <Col xs={6} md={3}>
                        <div className="stat-pill border-right">
                          <span className="label">Total Questions</span>
                          <strong className="value text-white">{test.questions.length}</strong>
                        </div>
                      </Col>
                      <Col xs={6} md={3}>
                        <div className="stat-pill border-right">
                          <span className="label">Correct Answers</span>
                          <strong className="value text-success">{results.correct}</strong>
                        </div>
                      </Col>
                      <Col xs={6} md={3}>
                        <div className="stat-pill border-right">
                          <span className="label">Incorrect Answers</span>
                          <strong className="value text-danger">{results.incorrect}</strong>
                        </div>
                      </Col>
                      <Col xs={6} md={3}>
                        <div className="stat-pill">
                          <span className="label">Accuracy Ratio</span>
                          <strong className="value text-info">{results.percentage}%</strong>
                        </div>
                      </Col>
                    </Row>
                    
                    <p className="mt-3 text-secondary text-sm">
                      * Negative marking applied: +2.0 marks for correct answers, -0.66 marks for wrong answers.
                    </p>

                    <div className="mt-4 d-flex justify-content-center gap-3">
                      <Button variant="warning" size="lg" onClick={handleRetake} className="retake-action-btn">
                        <FaRedo /> Retake Exam
                      </Button>
                      <Button as={Link} to="/mock-tests" variant="outline-light" size="lg">
                        Close Terminal
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </Col>

              {/* Detailed answers review */}
              <Col md={12}>
                <h3 className="mb-4 text-white"><FaInfoCircle className="text-warning me-2" /> Questions Analysis</h3>
                <div className="results-questions-list">
                  {test.questions.map((q, idx) => {
                    const ans = userAnswers[idx];
                    const isCorrect = ans === q.correctAnswer;
                    const isUnanswered = ans === undefined;

                    return (
                      <Card 
                        key={idx} 
                        className={`result-q-card mb-4 ${
                          isUnanswered ? "unanswered-border" : isCorrect ? "correct-border" : "incorrect-border"
                        }`}
                      >
                        <Card.Body className="p-4">
                          <div className="d-flex justify-content-between align-items-center mb-3">
                            <span className="badge bg-secondary">Question {idx + 1}</span>
                            {isUnanswered ? (
                              <span className="text-secondary fw-semibold">Unanswered</span>
                            ) : isCorrect ? (
                              <span className="text-success fw-bold d-flex align-items-center gap-1">
                                <FaCheckCircle /> Correct (+2.0)
                              </span>
                            ) : (
                              <span className="text-danger fw-bold d-flex align-items-center gap-1">
                                <FaTimesCircle /> Incorrect (-0.66)
                              </span>
                            )}
                          </div>

                          <h5 className="text-white mb-3">{q.question}</h5>

                          <div className="results-options-review">
                            {q.options.map((opt, oIdx) => {
                              const isUsersChoice = ans === oIdx;
                              const isCorrectAnswer = q.correctAnswer === oIdx;
                              
                              let optClass = "";
                              if (isCorrectAnswer) optClass = "correct-choice";
                              else if (isUsersChoice) optClass = "wrong-choice";

                              return (
                                <div key={oIdx} className={`option-review-row ${optClass}`}>
                                  <span className="opt-letter">
                                    {String.fromCharCode(65 + oIdx)}
                                  </span>
                                  <span className="opt-text">{opt}</span>
                                  {isCorrectAnswer && <span className="badge bg-success ms-auto">Correct Answer</span>}
                                  {isUsersChoice && !isCorrectAnswer && <span className="badge bg-danger ms-auto">Your Selection</span>}
                                </div>
                              );
                            })}
                          </div>

                          <Alert variant="dark" className="explanation-alert mt-4 bg-slate-900 border-slate-800">
                            <h6 className="text-warning fw-bold mb-2">Detailed Explanation:</h6>
                            <p className="mb-0 text-slate-300">{q.explanation}</p>
                          </Alert>
                        </Card.Body>
                      </Card>
                    );
                  })}
                </div>
              </Col>
            </Row>
          </Container>
        )}
      </div>

      {/* Submission Confirmation Modal */}
      <Modal show={showSubmitModal} onHide={() => setShowSubmitModal(false)} centered className="exam-submit-modal">
        <Modal.Header closeButton className="bg-dark text-white border-secondary">
          <Modal.Title>Submit Mock Exam?</Modal.Title>
        </Modal.Header>
        <Modal.Body className="bg-dark text-white">
          <p>Are you sure you want to finish the exam? You will not be able to change your choices once submitted.</p>
          <div className="d-flex justify-content-between mt-3 p-2 bg-secondary rounded-3 text-white">
            <span>Total Questions: <strong>{test.questions.length}</strong></span>
            <span>Attempted: <strong>{Object.keys(userAnswers).length}</strong></span>
            <span>Remaining: <strong>{test.questions.length - Object.keys(userAnswers).length}</strong></span>
          </div>
        </Modal.Body>
        <Modal.Footer className="bg-dark border-secondary">
          <Button variant="outline-light" onClick={() => setShowSubmitModal(false)}>
            Resume Test
          </Button>
          <Button variant="danger" onClick={handleSubmitConfirm}>
            Submit Answers
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default TestRunner;
