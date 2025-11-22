"use client"
import { Container, Row, Col, Form, Button } from 'react-bootstrap';

function ContactSection() {
    return (
        <section id="contact" className="section-padding position-relative">
            <div 
                className="position-absolute top-0 start-0 w-100 h-100 hero-bg"
                style={{
                    backgroundImage: "url('/images/map.jpg')",
                    filter: 'brightness(0.3)',
                    zIndex: -1
                }}
            />
            <Container>
                <Row className="justify-content-center">
                    <Col lg={10}>
                        <div className="p-lg-5 p-4" style={{background: 'rgba(0,0,0,0.6)', backdropFilter: 'blur(10px)', border: '1px solid rgba(255,255,255,0.1)'}}>
                            <Row className="align-items-center">
                                <Col lg={5} className="text-center text-lg-start mb-5 mb-lg-0">
                                    <h6 className="text-gold text-uppercase fw-bold mb-3">Reservation</h6>
                                    <h2 className="display-4 text-white mb-4">Book Your Table</h2>
                                    <p className="text-white-50 mb-4">
                                        +62 812 3456 7890<br/>
                                        reservations@lumiere.com
                                    </p>
                                    <p className="text-white-50">
                                        Jl. Senopati No. 123,<br/>
                                        Jakarta Selatan
                                    </p>
                                </Col>
                                <Col lg={7}>
                                    <Form>
                                        <Row>
                                            <Col md={6} className="mb-4">
                                                <Form.Control type="text" placeholder="Name" className="form-dark" />
                                            </Col>
                                            <Col md={6} className="mb-4">
                                                <Form.Control type="tel" placeholder="Phone" className="form-dark" />
                                            </Col>
                                            <Col md={6} className="mb-4">
                                                <Form.Control type="date" className="form-dark" />
                                            </Col>
                                            <Col md={6} className="mb-4">
                                                <Form.Select className="form-dark">
                                                    <option>2 People</option>
                                                    <option>4 People</option>
                                                    <option>VIP Room</option>
                                                </Form.Select>
                                            </Col>
                                        </Row>
                                        <Button className="btn-luxury w-100 py-3">
                                            Confirm Reservation
                                        </Button>
                                    </Form>
                                </Col>
                            </Row>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    )
}

export default ContactSection;