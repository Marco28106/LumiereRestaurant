"use client";
import { Container, Row, Col, Card } from 'react-bootstrap';

function ServiceSection() {
    const services = [
        {
            title: "Private Events",
            desc: "Exclusive rooms tailored for your private gatherings and celebrations.",
            path: "M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6"
        },
        {
            title: "Chef's Table",
            desc: "Experience the magic of cooking right in front of your eyes.",
            path: "M8.5 8a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM5 8a.5.5 0 0 0 0 1h3a.5.5 0 0 0 0-1H5z m-3-6a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM2 2a.5.5 0 0 0 0 1h3a.5.5 0 0 0 0-1H2z"
        },
        {
            title: "Premium Catering",
            desc: "Bring the taste of Lumière to your home or corporate event.",
            path: "M8 1a2 2 0 0 1 2 2v2H6V3a2 2 0 0 1 2-2zm3 4V3a3 3 0 1 0-6 0v2H3.36a1.5 1.5 0 0 0-1.483 1.277L.85 13.13A2.5 2.5 0 0 0 3.322 16h9.356a2.5 2.5 0 0 0 2.472-2.87l-1.028-6.853A1.5 1.5 0 0 0 12.64 5H11z"
        }
    ];

    return (
        <section id="services" className="section-padding bg-dark">
            <Container>
                <Row className="justify-content-center mb-5">
                    <Col md={8} className="text-center">
                        <h6 className="text-gold text-uppercase fw-bold" style={{letterSpacing: '3px'}}>Our Expertise</h6>
                        <h2 className="display-4 text-white">Why Choose Us</h2>
                    </Col>
                </Row>
                <Row>
                    {services.map((item, index) => (
                        <Col lg={4} className="mb-4" key={index}>
                            <Card className="h-100 card-glass text-center p-5 rounded-0">
                                <div className="service-icon-box">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" fill="currentColor" viewBox="0 0 16 16">
                                        <path d={item.path}/>
                                    </svg>
                                </div>
                                <Card.Body className="p-0">
                                    <h3 className="h4 fw-bold text-white mb-3">{item.title}</h3>
                                    <p className="text-secondary mb-0 lh-lg">{item.desc}</p>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
            </Container>
        </section>
    )
}

export default ServiceSection;