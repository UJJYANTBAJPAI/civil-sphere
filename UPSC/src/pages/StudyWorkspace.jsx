import { useState, useEffect } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import { Container, Row, Col, Card, Button, Form, Alert } from "react-bootstrap";
import { 
  FaArrowLeft, 
  FaBookOpen, 
  FaEdit, 
  FaCheckCircle, 
  FaDownload, 
  FaExpandArrowsAlt, 
  FaCompress, 
  FaListUl,
  FaLightbulb
} from "react-icons/fa";

function StudyWorkspace() {
  const { subjectId, chapterId } = useParams();
  const navigate = useNavigate();
  
  const [subject, setSubject] = useState(null);
  const [currentChapter, setCurrentChapter] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Custom workspace features
  const [notes, setNotes] = useState("");
  const [notesSaved, setNotesSaved] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  // Syllabus checklist tracking
  const [checklist, setChecklist] = useState({});

  // Fetch subject details from API
  useEffect(() => {
    setLoading(true);
    setError(null);
    
    fetch(`/api/subjects/${subjectId}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Subject data not found on server.");
        }
        return res.json();
      })
      .then((data) => {
        setSubject(data);
        const chap = data.chapters.find(
          (c) => c.id.toLowerCase() === chapterId.toLowerCase()
        );
        if (chap) {
          setCurrentChapter(chap);
          // Load notes from localStorage
          const savedNotes = localStorage.getItem(`civilsphere_notes_${subjectId}_${chap.id}`);
          setNotes(savedNotes || "");
          
          // Load completion status from localStorage
          const completionStatus = localStorage.getItem(`civilsphere_comp_${subjectId}_${chap.id}`);
          setIsCompleted(completionStatus === "true");
          
          // Load checklist state from localStorage
          const savedChecklist = localStorage.getItem(`civilsphere_chk_${subjectId}_${chap.id}`);
          if (savedChecklist) {
            setChecklist(JSON.parse(savedChecklist));
          } else {
            // Initialize all items as unchecked
            const initialChecklist = {};
            (chap.syllabus || []).forEach((_, idx) => {
              initialChecklist[idx] = false;
            });
            setChecklist(initialChecklist);
          }
        } else {
          setError("Requested chapter was not found in this subject module.");
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error loading subject workspace:", err);
        setError("Failed to connect to the CivilSphere API. Please ensure the backend server is running on port 5000.");
        setLoading(false);
      });
  }, [subjectId, chapterId]);

  // Handle saving notes
  const saveNotes = () => {
    if (currentChapter) {
      localStorage.setItem(`civilsphere_notes_${subjectId}_${currentChapter.id}`, notes);
      setNotesSaved(true);
      setTimeout(() => setNotesSaved(false), 2000);
    }
  };

  // Handle completion toggle
  const toggleCompleted = (e) => {
    const checked = e.target.checked;
    setIsCompleted(checked);
    if (currentChapter) {
      localStorage.setItem(`civilsphere_comp_${subjectId}_${currentChapter.id}`, checked ? "true" : "false");
    }
  };

  // Handle checklist item toggle
  const toggleChecklistItem = (index) => {
    const updated = { ...checklist, [index]: !checklist[index] };
    setChecklist(updated);
    if (currentChapter) {
      localStorage.setItem(`civilsphere_chk_${subjectId}_${currentChapter.id}`, JSON.stringify(updated));
    }
  };

  // Helper to get completion percentage
  const getProgressPercentage = () => {
    if (!checklist || Object.keys(checklist).length === 0) return 0;
    const checkedCount = Object.values(checklist).filter(Boolean).length;
    const totalCount = Object.keys(checklist).length;
    return Math.round((checkedCount / totalCount) * 100);
  };

  if (loading) {
    return (
      <div className="workspace-loading-screen">
        <div className="spinner"></div>
        <h3>Configuring Study Workspace...</h3>
        <p>Fetching syllabus resources and compiling PDF study notes.</p>
      </div>
    );
  }

  if (error || !currentChapter) {
    return (
      <Container className="mt-5 mb-5 pt-5 pb-5 text-center">
        <Alert variant="danger" className="shadow-lg p-5 rounded-4">
          <Alert.Heading className="fs-3 mb-3">Workspace Error</Alert.Heading>
          <p className="fs-5 mb-4">{error || "Subject resources could not be loaded."}</p>
          <hr />
          <div className="d-flex justify-content-center gap-3 mt-4">
            <Button as={Link} to="/" variant="primary" size="lg">
              Return Home
            </Button>
            <Button onClick={() => window.location.reload()} variant="outline-danger" size="lg">
              Retry Connection
            </Button>
          </div>
        </Alert>
      </Container>
    );
  }

  const pdfUrl = `/api/pdfs/${subjectId}/${currentChapter.id}.pdf`;

  return (
    <div className={`study-workspace-layout ${isFullscreen ? "fullscreen-mode" : ""}`}>
      {/* Workspace Header */}
      <header className="workspace-header">
        <div className="header-left">
          <Button 
            as={Link} 
            to={`/${subjectId}`} 
            className="workspace-back-btn"
          >
            <FaArrowLeft /> Exit Workspace
          </Button>
          <div className="workspace-title-box">
            <span className="subject-badge">{subject.name}</span>
            <h2 className="chapter-title">{currentChapter.title}</h2>
          </div>
        </div>
        <div className="header-right">
          <Button 
            variant="outline-light" 
            onClick={() => setIsFullscreen(!isFullscreen)} 
            className="workspace-control-btn"
            title={isFullscreen ? "Show Sidebar" : "Distraction-Free Mode"}
          >
            {isFullscreen ? <FaCompress /> : <FaExpandArrowsAlt />} 
            <span className="d-none d-md-inline ms-2">{isFullscreen ? "Exit Fullscreen" : "Full Screen PDF"}</span>
          </Button>
          <Button 
            href={pdfUrl}
            download
            variant="warning"
            className="workspace-download-btn"
          >
            <FaDownload /> <span className="d-none d-sm-inline ms-1">Download PDF</span>
          </Button>
        </div>
      </header>

      {/* Main Workspace split screen */}
      <div className="workspace-body">
        {/* Left Control Panel (Sidebar) */}
        {!isFullscreen && (
          <aside className="workspace-sidebar">
            <div className="sidebar-scroll-container">
              {/* Progress Summary Card */}
              <Card className="study-card progress-summary-card">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center mb-3">
                    <h5 className="card-title-custom"><FaCheckCircle className="text-warning me-2" /> Progress Tracker</h5>
                    <Form.Check 
                      type="switch"
                      id="chapter-completed-switch"
                      label="Completed"
                      checked={isCompleted}
                      onChange={toggleCompleted}
                      className="completion-switch"
                    />
                  </div>
                  <div className="progress-bar-container">
                    <div className="progress-labels">
                      <span>Syllabus Coverage</span>
                      <strong>{getProgressPercentage()}%</strong>
                    </div>
                    <div className="custom-progress-bar">
                      <div 
                        className="progress-fill" 
                        style={{ width: `${getProgressPercentage()}%` }}
                      ></div>
                    </div>
                  </div>
                </Card.Body>
              </Card>

              {/* Syllabus Checklist Card */}
              <Card className="study-card checklist-card">
                <Card.Body>
                  <h5 className="card-title-custom"><FaListUl className="text-primary me-2" /> Key Topics Checklist</h5>
                  <p className="card-subtitle-custom">Mark topics as you finish reading them in the document:</p>
                  <div className="checklist-items mt-3">
                    {(currentChapter.syllabus || []).map((item, index) => (
                      <div key={index} className="checklist-item-row">
                        <Form.Check 
                          type="checkbox"
                          id={`chk-${index}`}
                          checked={!!checklist[index]}
                          onChange={() => toggleChecklistItem(index)}
                        />
                        <label 
                          htmlFor={`chk-${index}`} 
                          className={`checklist-label ${checklist[index] ? "checked" : ""}`}
                        >
                          {item}
                        </label>
                      </div>
                    ))}
                  </div>
                </Card.Body>
              </Card>

              {/* Notes Taking Area */}
              <Card className="study-card notes-card">
                <Card.Body>
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h5 className="card-title-custom"><FaEdit className="text-success me-2" /> Personal Notes</h5>
                    <Button size="sm" variant="success" onClick={saveNotes} className="notes-save-btn">
                      {notesSaved ? "Saved!" : "Save Notes"}
                    </Button>
                  </div>
                  <Form.Control
                    as="textarea"
                    rows={6}
                    placeholder="Type summaries, key formulas, facts, or questions here. Your notes are saved automatically on this device."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="notes-textarea"
                  />
                  <div className="notes-tips mt-2">
                    <FaLightbulb className="text-warning me-1" />
                    <span>Auto-saved locally. Write notes to help revise later.</span>
                  </div>
                </Card.Body>
              </Card>

              {/* Chapters In This Subject */}
              <Card className="study-card navigation-card">
                <Card.Body>
                  <h5 className="card-title-custom"><FaBookOpen className="text-info me-2" /> Subject Modules</h5>
                  <p className="card-subtitle-custom">Switch to other chapters in {subject.name}:</p>
                  <div className="sidebar-chapter-list mt-3">
                    {subject.chapters.map((chap) => (
                      <button
                        key={chap.id}
                        onClick={() => navigate(`/study/${subjectId}/${chap.id}`)}
                        className={`sidebar-chapter-link ${
                          chap.id.toLowerCase() === chapterId.toLowerCase() ? "active" : ""
                        }`}
                      >
                        <span className="chapter-bullet">•</span>
                        <div className="chapter-link-details">
                          <span className="title">{chap.title}</span>
                          <span className="desc">{chap.description}</span>
                        </div>
                      </button>
                    ))}
                  </div>
                </Card.Body>
              </Card>
            </div>
          </aside>
        )}

        {/* Right Panel: Embedded PDF Reader */}
        <main className={`workspace-viewer ${isFullscreen ? "fullscreen-viewer" : ""}`}>
          <div className="pdf-viewer-container">
            <iframe
              src={`${pdfUrl}#toolbar=1&navpanes=0`}
              title={currentChapter.title}
              width="100%"
              height="100%"
              className="pdf-iframe-element"
            />
          </div>
        </main>
      </div>
    </div>
  );
}

export default StudyWorkspace;
