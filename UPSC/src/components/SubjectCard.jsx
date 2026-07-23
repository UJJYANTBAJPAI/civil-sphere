import { Link } from "react-router-dom";
import { Card, Button } from "react-bootstrap";

function SubjectCard({ subject, description, icon, link }) {
  return (
    <Card className="subject-card">

      <Card.Body>

        <div className="subject-icon">
          {icon}
        </div>

        <Card.Title className="subject-title">
          {subject}
        </Card.Title>

        <Card.Text className="subject-description">
          {description}
        </Card.Text>

        {link ? (
          <Button as={Link} to={link} className="subject-btn">
            Explore
          </Button>
        ) : (
          <Button className="subject-btn">
            Explore
          </Button>
        )}

      </Card.Body>

    </Card>
  );
}

export default SubjectCard;