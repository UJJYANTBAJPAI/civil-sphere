import { Container, Row, Col, Form, Button, Card } from "react-bootstrap";
import {
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
  FaPaperPlane,
} from "react-icons/fa";

function Contact() {
  return (
    <>
      {/* Hero */}

      <section className="contact-hero">

        <Container>

          <h1>Contact Us</h1>

          <p>
            We'd love to hear from you. Get in touch with the CivilSphere Team.
          </p>

        </Container>

      </section>

      {/* Contact */}

      <Container className="mt-5 mb-5">

        <Row>

          {/* Left */}

          <Col lg={5}>

            <Card className="contact-card">

              <h3>Get in Touch</h3>

              <p>
                Have any questions regarding UPSC preparation or CivilSphere?
                Feel free to contact us.
              </p>

              <hr />

              <p>
                <FaEnvelope className="contact-icon" />
                support@civilsphere.com
              </p>

              <p>
                <FaPhoneAlt className="contact-icon" />
                +91 98765 43210
              </p>

              <p>
                <FaMapMarkerAlt className="contact-icon" />
                Lucknow, Uttar Pradesh, India
              </p>

              <p>
                <FaClock className="contact-icon" />
                Monday - Saturday
                <br />
                9:00 AM - 6:00 PM
              </p>

            </Card>

          </Col>

          {/* Right */}

          <Col lg={7}>

            <Card className="contact-form-card">

              <h3>Send a Message</h3>

              <Form>

                <Form.Group className="mb-3">

                  <Form.Label>Full Name</Form.Label>

                  <Form.Control
                    type="text"
                    placeholder="Enter your name"
                  />

                </Form.Group>

                <Form.Group className="mb-3">

                  <Form.Label>Email Address</Form.Label>

                  <Form.Control
                    type="email"
                    placeholder="Enter your email"
                  />

                </Form.Group>

                <Form.Group className="mb-3">

                  <Form.Label>Subject</Form.Label>

                  <Form.Control
                    type="text"
                    placeholder="Subject"
                  />

                </Form.Group>

                <Form.Group className="mb-3">

                  <Form.Label>Message</Form.Label>

                  <Form.Control
                    as="textarea"
                    rows={5}
                    placeholder="Write your message..."
                  />

                </Form.Group>

                <Button className="contact-btn">

                  <FaPaperPlane style={{ marginRight: "8px" }} />

                  Send Message

                </Button>

              </Form>

            </Card>

          </Col>

        </Row>

      </Container>

      {/* FAQ */}

      <section className="faq-section">

        <Container>

          <h2 className="section-title">
            Frequently Asked Questions
          </h2>

          <Row>

            <Col md={4}>

              <Card className="faq-card">

                <h5>📚 Is CivilSphere free?</h5>

                <p>
                  Yes. Most notes, PDFs and learning resources are available free for learners.
                </p>

              </Card>

            </Col>

            <Col md={4}>

              <Card className="faq-card">

                <h5>📝 Are Mock Tests Available?</h5>

                <p>
                  Yes. Practice topic-wise and full-length UPSC mock tests anytime.
                </p>

              </Card>

            </Col>

            <Col md={4}>

              <Card className="faq-card">

                <h5>📄 Can I Download PDFs?</h5>

                <p>
                  Yes. You can view and download notes, current affairs and other study material.
                </p>

              </Card>

            </Col>

          </Row>

        </Container>

      </section>
    </>
  );
}

export default Contact;