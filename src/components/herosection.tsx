"use client"
import Carousel from 'react-bootstrap/Carousel';
import { Button, Container, Row, Col } from 'react-bootstrap';

const HeroSection = () => {
    const slides = [
        {
            subtitle: "Taste of Elegance",
            title: "Culinary Artistry",
            image: "/images/banner_01.JPG",
        },
        {
            subtitle: "Exceptional Quality",
            title: "Organic & Fresh",
            image: "/images/banner_02.JPG",
        },
        {
            subtitle: "Unforgettable Moments",
            title: "Luxury Ambience",
            image: "/images/banner_03.jpg",
        },
    ]

    return (
        <section id="home" className="vh-100 p-0 overflow-hidden">
            <Carousel fade interval={6000} controls={false} indicators={false} pause={false}>
                {slides.map((slide, index) => (
                    <Carousel.Item key={index} className="vh-100 position-relative">
                        <div 
                            className="w-100 h-100 hero-bg"
                            style={{
                                backgroundImage:`url(${slide.image})`,
                            }}
                        />
                        <div 
                            className="position-absolute top-0 start-0 w-100 h-100 d-flex align-items-center justify-content-center text-center"
                            style={{background: 'linear-gradient(to bottom, rgba(0,0,0,0.3), rgba(0,0,0,0.8))'}}
                        >
                            <Container>
                                <Row className="justify-content-center">
                                    <Col lg={8}>
                                        <h6 className="text-gold text-uppercase letter-spacing-3 mb-4 fw-bold fade-in-up" style={{letterSpacing: '4px'}}>
                                            {slide.subtitle}
                                        </h6>
                                        <h1 className="display-1 fw-bold mb-5 text-white" style={{fontSize: '5rem'}}>
                                            {slide.title}
                                        </h1>
                                        <div className="d-flex justify-content-center gap-4">
                                            <Button className="btn-luxury">View Menu</Button>
                                            <Button className="btn-outline-luxury text-white border-white">Book Table</Button>
                                        </div>
                                    </Col>
                                </Row>
                            </Container>
                        </div>
                    </Carousel.Item>
                ))}
            </Carousel>
        </section>
    )
}

export default HeroSection;