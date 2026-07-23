import { Card, Button } from "react-bootstrap";
import { Link } from "react-router-dom";
import { FaFilePdf, FaEye, FaDownload } from "react-icons/fa";

function PDFCard({ title, description, file, subjectId, chapterId }) {
  const isDynamic = subjectId && chapterId;
  const pdfUrl = isDynamic 
    ? `/api/pdfs/${subjectId}/${chapterId}.pdf` 
    : file;

  return (
    <Card className="pdf-card">

      <Card.Body>

        <FaFilePdf className="pdf-icon" />

        <Card.Title>{title}</Card.Title>

        <Card.Text>{description}</Card.Text>

        <div className="pdf-buttons">

          {isDynamic ? (
            <Button
              className="view-btn"
              as={Link}
              to={`/study/${subjectId}/${chapterId}`}
            >
              <FaEye /> View
            </Button>
          ) : (
            <Button
              className="view-btn"
              href={pdfUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaEye /> View
            </Button>
          )}

          <Button
            className="download-btn"
            href={pdfUrl}
            download
          >
            <FaDownload /> Download
          </Button>

        </div>

      </Card.Body>

    </Card>
  );
}

export default PDFCard;