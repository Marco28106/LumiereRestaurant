"use client"
import { Container, Row, Col, Form, Button, InputGroup } from "react-bootstrap";
import 'bootstrap-icons/font/bootstrap-icons.css';

export default function Footer() {
    return (
        <footer className="footer-main">
            <Container>
                <Row className="gy-5 mb-5 justify-content-between">
                    <Col lg={4}>
                        <h3 className="fw-bold text-white mb-4 d-flex align-items-center gap-2">
                            LUMIÈRE
                            <span className="bg-gold rounded-circle" style={{width:'8px', height:'8px'}}></span>
                        </h3>
                        <p className="text-secondary pe-lg-5">
                            A sanctuary of gastronomy where tradition meets modern luxury. 
                            Every dish tells a story of passion and excellence.
                        </p>
                    </Col>
                    <Col lg={3}>
                        <h5 className="text-white mb-4 fw-bold">Open Hours</h5>
                        <ul className="list-unstyled text-secondary">
                            <li className="mb-3 d-flex justify-content-between">
                                <span>Mon - Fri</span>
                                <span className="text-white">11 AM - 10 PM</span>
                            </li>
                            <li className="mb-3 d-flex justify-content-between">
                                <span>Sat - Sun</span>
                                <span className="text-white">10 AM - 11 PM</span>
                            </li>
                        </ul>
                    </Col>
                    <Col lg={4}>
                        <h5 className="text-white mb-4 fw-bold">Newsletter</h5>
                        <Form>
                            <InputGroup>
                                <Form.Control 
                                    placeholder="Your Email Address" 
                                    className="form-dark border-end-0"
                                />
                                <Button variant="outline-secondary" className="border-start-0 text-gold border-secondary">
                                    <i className="bi bi-arrow-right"></i>
                                </Button>
                            </InputGroup>
                        </Form>
                        <div className="d-flex gap-3 mt-4">
                            {['facebook', 'instagram', 'twitter', 'youtube'].map(icon => (
                                <a key={icon} href="#" className="text-secondary fs-5 hover-gold transition-all">
                                    <i className={`bi bi-${icon}`}></i>
                                </a>
                            ))}
                        </div>
                    </Col>
                </Row>
                <div className="text-center border-top border-secondary pt-4">
                    <p className="text-secondary small mb-0">&copy; 2024 LUMIÈRE Restaurant. All Rights Reserved.</p>
                </div>
            </Container>
        </footer>   
    )
}