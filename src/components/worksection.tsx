'use client'
import { Button, Card, Container, Row, Col, Badge } from 'react-bootstrap';
import Image from 'next/image';

function WorkSection() {
    const menus = [
        { 
            title: "Wagyu A5 Steak", 
            price: "$145", 
            img: "/images/image-44.jpg", 
            category: "Signature",
            desc: "Japanese A5 Wagyu beef served with truffle mashed potatoes and gold leaf." 
        },
        { 
            title: "Truffle Risotto", 
            price: "$55", 
            img: "/images/image-45.jpg", 
            category: "Bestseller",
            desc: "Creamy arborio rice slow-cooked with wild mushrooms and aged parmesan." 
        },
        { 
            title: "Lobster Thermidor", 
            price: "$98", 
            img: "/images/image-46.jpg", 
            category: "Seafood",
            desc: "Fresh Atlantic lobster baked with a rich creamy cognac sauce and cheese crust." 
        }
    ];

    return (
        <section id="menu" className="section-padding position-relative">
            <Container>
                <div className="text-center mb-5">
                    <h6 className="text-gold text-uppercase fw-bold" style={{letterSpacing: '3px'}}>Culinary Masterpieces</h6>
                    <h2 className="display-3 text-white mb-4">Signature Menu</h2>
                    <div className="mx-auto bg-gold" style={{height: '2px', width: '80px'}}></div>
                </div>
                <Row>
                    {menus.map((menu, index) => (
                        <Col lg={4} md={6} className="mb-4" key={index}>
                            <Card className="h-100 card-glass border-0 rounded-0 overflow-hidden">
                                <div className="position-relative overflow-hidden" style={{height: "300px"}}>
                                    <div className="img-hover-zoom w-100 h-100">
                                        <Image 
                                            src={menu.img} 
                                            alt={menu.title}
                                            fill
                                            style={{objectFit: 'cover'}}
                                        />
                                    </div>
                                    <div className="position-absolute top-0 end-0 m-3 px-3 py-2 bg-gold text-dark fw-bold shadow-sm">
                                        {menu.price}
                                    </div>
                                    <Badge bg="dark" className="position-absolute top-0 start-0 m-3 px-3 py-2 text-gold border border-secondary">
                                        {menu.category}
                                    </Badge>
                                </div>
                                <Card.Body className="p-4 text-center d-flex flex-column">
                                    <Card.Title className="fw-bold h3 text-white mb-3" style={{fontFamily: 'var(--font-playfair)'}}>
                                        {menu.title}
                                    </Card.Title>
                                    <Card.Text className="text-secondary mb-4 flex-grow-1">
                                        {menu.desc}
                                    </Card.Text>
                                    <Button className="btn-outline-luxury w-100 mt-auto">Order Now</Button>
                                </Card.Body>
                            </Card>
                        </Col>
                    ))}
                </Row>
                <div className="text-center mt-5">
                    <Button className="btn-luxury px-5">View Full Menu</Button>
                </div>
            </Container>
        </section>
    )
}

export default WorkSection;