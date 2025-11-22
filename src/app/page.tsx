"use client";
import React from "react";
import Image from "next/image";
import HeroSection from "../components/herosection";
import WorkSection from "../components/worksection";
import ServiceSection from "../components/servicesection";
import ContactSection from "../components/contactsection";
import { Container, Row, Col, Button } from "react-bootstrap";

export default function Home() {
  return (
    <main>
      <HeroSection />
      
      <section id="about" className="section-padding bg-dark position-relative">
        <Container>
          <Row className="align-items-center">
            <Col lg={6} className="mb-5 mb-lg-0">
                <div className="position-relative pe-lg-5">
                    <div className="position-absolute top-0 start-0 w-100 h-100 border border-secondary" style={{transform: 'translate(-20px, -20px)', zIndex: 0}}></div>
                    <div className="position-relative" style={{zIndex: 1}}>
                        <Image 
                            src="/images/about.jpg" 
                            alt="Chef" 
                            width={600}
                            height={700}
                            className="img-fluid w-100"
                            style={{objectFit: 'cover', filter: 'sepia(20%) contrast(1.1)'}}
                        />
                    </div>
                </div>
            </Col>
            <Col lg={6}>
              <h6 className="text-gold text-uppercase fw-bold mb-3" style={{letterSpacing: '3px'}}>About Us</h6>
              <h2 className="display-4 fw-bold mb-4 text-white">
                We Cook With <br/> <span className="text-gold fst-italic">Passion & Soul</span>
              </h2>
              <p className="text-secondary lead mb-4">
                Established in 2010, Lumière has become a landmark for culinary excellence. 
                We believe that food is not just sustenance, but an emotion that connects people.
              </p>
              <div className="row mb-5">
                  <div className="col-6 border-end border-secondary">
                      <h3 className="display-5 text-white fw-bold">15+</h3>
                      <span className="text-gold text-uppercase small ls-1">Years of Service</span>
                  </div>
                  <div className="col-6 ps-4">
                      <h3 className="display-5 text-white fw-bold">50+</h3>
                      <span className="text-gold text-uppercase small ls-1">Awards Won</span>
                  </div>
              </div>
              <Button className="btn-luxury">
                  Read Our Story
              </Button>
            </Col>
          </Row>
        </Container>
      </section>

      <WorkSection />
      
      <ServiceSection />
      
      <ContactSection />
    </main>
  );
}