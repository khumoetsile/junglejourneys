import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/lib/seo";
import { Shield, Heart, Users, Award, MapPin, Phone, Mail } from "lucide-react";

export default function About() {
  const openEnquiryModal = () => {
    const event = new CustomEvent('openEnquiryModal');
    window.dispatchEvent(event);
  };

  return (
    <>
      <SEO 
        title="About Us | Jungle Journeys Mobile Safaris"
        description="Learn about Jungle Journeys Mobile Safaris, Botswana's EMT-led safari operator. Meet our founder Rutendo Fernando and discover our commitment to safety and sustainability."
        keywords="about jungle journeys, EMT safari guide, Rutendo Fernando, Botswana safari company, safari safety"
      />

      {/* Hero Section */}
      <section className="relative py-32 pt-24 overflow-hidden" data-testid="about-hero">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="Safari guide in Botswana wilderness with binoculars"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl lg:text-6xl font-bold font-serif mb-6" data-testid="about-title">
            About Jungle Journeys
          </h1>
          <p className="text-xl lg:text-2xl max-w-4xl mx-auto opacity-90">
            Proudly Botswana-based, EMT-led mobile safaris delivering unmatched safety, comfort, and authentic wilderness experiences since our founding.
          </p>
        </div>
      </section>

      {/* Company Overview */}
      <section className="py-20 bg-background" data-testid="company-overview">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Our Story</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
                <p>
                  Jungle Journeys Mobile Safaris is a proudly Botswana-based operator crafting unforgettable journeys across the Okavango Delta, Chobe National Park, Moremi, Khwai, Makgadikgadi, and the Central Kalahari.
                </p>
                <p>
                  What sets us apart is our commitment to safety and professional care. Our Founder & Director, Rutendo Fernando, is a licensed Advanced Emergency Medical Technician (EMT) who personally accompanies every safari—delivering unmatched safety, comfort, and professional care from your first briefing to your final sundowner.
                </p>
                <p>
                  We believe that exceptional safari experiences should be accessible to everyone, which is why we offer flexible packages ranging from budget-friendly adventures to luxury custom experiences, all while maintaining our unwavering commitment to safety and sustainability.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
                alt="Safari camp setup in African wilderness"
                className="rounded-lg object-cover h-48"
              />
              <img 
                src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300"
                alt="Professional safari guide with wildlife knowledge"
                className="rounded-lg object-cover h-48 mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 bg-muted" data-testid="vision-mission">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <Card className="p-8">
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  <Heart className="w-8 h-8 text-primary mr-3" />
                  <h3 className="text-2xl font-bold font-serif">Our Vision</h3>
                </div>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  To be Botswana's most trusted and memorable mobile safari operator, delivering personalized, sustainable, life-changing experiences that connect people with nature while supporting local communities and conservation efforts.
                </p>
              </CardContent>
            </Card>

            <Card className="p-8">
              <CardContent className="p-0">
                <div className="flex items-center mb-4">
                  <MapPin className="w-8 h-8 text-secondary mr-3" />
                  <h3 className="text-2xl font-bold font-serif">Our Mission</h3>
                </div>
                <p className="text-muted-foreground text-lg leading-relaxed">
                  To offer safe, professional, and inspiring journeys that celebrate Botswana's natural heritage while empowering local communities through sustainable tourism practices and authentic cultural exchanges.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Founder's Message */}
      <section className="py-20 bg-background" data-testid="founder-message">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Message from Our Founder</h2>
            </div>
            
            <Card className="p-8 lg:p-12 shadow-lg">
              <CardContent className="p-0">
                <div className="flex flex-col lg:flex-row items-center gap-8">
                  <div className="w-48 h-48 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0">
                    <div className="w-32 h-32 rounded-full bg-primary/40 flex items-center justify-center">
                      <span className="text-4xl font-bold text-primary">RF</span>
                    </div>
                  </div>
                  
                  <div className="flex-1">
                    <blockquote className="text-lg lg:text-xl text-muted-foreground italic mb-6 leading-relaxed">
                      "Welcome to Jungle Journeys. I'm passionate about sharing Botswana's beauty through authentic wilderness experiences. As a licensed Advanced EMT, your wellbeing is my highest priority. I personally guide each journey so you can relax and immerse yourself in nature's wonders, knowing that professional medical care is always at hand."
                    </blockquote>
                    
                    <div className="border-t pt-6">
                      <p className="font-semibold text-lg text-foreground">Rutendo Fernando</p>
                      <p className="text-primary font-medium">Founder & Director</p>
                      <p className="text-sm text-muted-foreground mt-1">Licensed Advanced Emergency Medical Technician</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-muted" data-testid="our-values">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Our Values</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The principles that guide every safari experience we create
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center" data-testid="value-safety">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-3">Safety First</h3>
              <p className="text-muted-foreground">EMT-led safaris with comprehensive medical preparedness and emergency protocols.</p>
            </div>

            <div className="text-center" data-testid="value-authenticity">
              <div className="w-16 h-16 mx-auto mb-4 bg-secondary/10 rounded-full flex items-center justify-center">
                <Heart className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-3">Authenticity</h3>
              <p className="text-muted-foreground">Genuine wilderness experiences that respect nature and local cultures.</p>
            </div>

            <div className="text-center" data-testid="value-sustainability">
              <div className="w-16 h-16 mx-auto mb-4 bg-accent/20 rounded-full flex items-center justify-center">
                <span className="text-2xl">🌱</span>
              </div>
              <h3 className="text-xl font-bold font-serif mb-3">Sustainability</h3>
              <p className="text-muted-foreground">Low-impact practices that benefit conservation and local communities.</p>
            </div>

            <div className="text-center" data-testid="value-excellence">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <Award className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-3">Excellence</h3>
              <p className="text-muted-foreground">Personalized service and attention to detail in every safari experience.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team & Credentials */}
      <section className="py-20 bg-background" data-testid="team-credentials">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Professional Credentials</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our commitment to professional standards and continuous training
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <Shield className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Advanced EMT Certification</h3>
                <p className="text-muted-foreground">Licensed Advanced Emergency Medical Technician with current certifications and ongoing training.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-16 h-16 mx-auto mb-4 bg-secondary/10 rounded-full flex items-center justify-center">
                  <Users className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Professional Guide Network</h3>
                <p className="text-muted-foreground">Experienced local guides with deep wildlife knowledge and cultural understanding.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-16 h-16 mx-auto mb-4 bg-accent/20 rounded-full flex items-center justify-center">
                  <Award className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-3">Tourism Operator License</h3>
                <p className="text-muted-foreground">Fully licensed tourism operator with all required permits and insurance coverage.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-muted" data-testid="contact-info">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Get in Touch</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Ready to start planning your Botswana adventure? We're here to help.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <Card className="text-center p-6">
              <CardContent className="p-0">
                <MapPin className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-2">Office Location</h3>
                <p className="text-muted-foreground">Maun, Botswana</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <Phone className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-2">Phone/WhatsApp</h3>
                <a href="tel:+26776986450" className="text-primary hover:underline" data-testid="contact-phone">
                  +267 76986450
                </a>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <Mail className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-2">Email</h3>
                <a href="mailto:info@junglejourneys.co.bw" className="text-primary hover:underline" data-testid="contact-email">
                  info@junglejourneys.co.bw
                </a>
              </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <Button 
              onClick={openEnquiryModal}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold"
              data-testid="about-plan-safari"
            >
              Plan Your Safari
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
