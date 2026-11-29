import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/lib/seo";
import { Shield, Heart, Users, Award, Leaf, Star, Phone, MapPin, Clock, Check, X } from "lucide-react";

export default function WhyUs() {
  const openEnquiryModal = () => {
    const event = new CustomEvent('openEnquiryModal');
    window.dispatchEvent(event);
  };

  const whatsappUrl = "https://wa.me/26776724642?text=Hi%20Jungle%20Journeys,%20I'd%20like%20to%20learn%20more%20about%20your%20safari%20services.";

  const features = [
    {
      icon: Shield,
      title: "24/7 Safety & Care",
      description: "EMT-led safaris with professional medical protocols and emergency preparedness for complete peace of mind.",
      details: [
        "Licensed Advanced EMT on every safari",
        "Comprehensive medical equipment",
        "Emergency evacuation partnerships",
        "Professional safety briefings",
        "24/7 medical support available"
      ]
    },
    {
      icon: Users,
      title: "Expert Local Guides",
      description: "Deep knowledge of wildlife behavior, terrain, and local culture ensures authentic and enriching experiences.",
      details: [
        "Years of guiding experience",
        "Intimate knowledge of wildlife",
        "Cultural sensitivity and respect",
        "Tracking and bush skills",
        "Storytelling and education"
      ]
    },
    {
      icon: Award,
      title: "Flexible Packages",
      description: "Options for every budget and travel style, from budget-friendly adventures to luxury custom experiences.",
      details: [
        "Budget to luxury options",
        "Customizable itineraries",
        "Various accommodation levels",
        "Group size flexibility",
        "Seasonal pricing available"
      ]
    },
    {
      icon: Heart,
      title: "Authentic Bush Comfort",
      description: "Real wilderness experiences with thoughtful touches that ensure comfort without compromising authenticity.",
      details: [
        "Comfortable camping equipment",
        "Quality bush cuisine",
        "Proper sanitation facilities",
        "Solar power for essentials",
        "Weather-appropriate shelter"
      ]
    },
    {
      icon: Leaf,
      title: "Sustainable Travel",
      description: "Low-impact camping practices and community partnerships that benefit local conservation efforts.",
      details: [
        "Leave No Trace principles",
        "Community employment priority",
        "Conservation partnerships",
        "Local sourcing when possible",
        "Educational conservation focus"
      ]
    },
    {
      icon: Star,
      title: "Personalized Service",
      description: "You're never just a booking number. Every guest receives individual attention and customized experiences.",
      details: [
        "Personal pre-trip consultation",
        "Customized dietary accommodations",
        "Flexible activity scheduling",
        "Individual attention to interests",
        "Post-trip follow-up support"
      ]
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      location: "United Kingdom",
      rating: 5,
      text: "The EMT-led safety approach gave us complete confidence to enjoy every moment. Rutendo's medical expertise and passion for wildlife made this the safari of a lifetime.",
      highlight: "Professional medical care in the wilderness"
    },
    {
      name: "Mark Peterson",
      location: "United States",
      rating: 5,
      text: "Incredible value for money! The budget safari exceeded our expectations with professional guides, amazing wildlife sightings, and authentic bush experiences.",
      highlight: "Outstanding value and authentic experiences"
    },
    {
      name: "Anna Liu",
      location: "Australia",
      rating: 5,
      text: "The custom safari was perfectly tailored to our family's needs. The local guides' knowledge and the sustainable approach made it both educational and responsible.",
      highlight: "Perfect customization and sustainability focus"
    }
  ];

  const credentials = [
    {
      icon: Shield,
      title: "Advanced EMT Certification",
      description: "Licensed Advanced Emergency Medical Technician with current certifications and ongoing professional development."
    },
    {
      icon: Users,
      title: "Licensed Tourism Operator",
      description: "Fully licensed and insured tourism operator with all required permits and industry certifications."
    },
    {
      icon: Award,
      title: "Local Community Partnerships",
      description: "Strong partnerships with local communities ensuring authentic cultural experiences and community benefit."
    }
  ];

  return (
    <>
      <SEO 
        title="Why Choose Jungle Journeys | EMT-Led Safari Advantages"
        description="Discover why Jungle Journeys stands apart: EMT-led safety, expert guides, flexible packages, sustainability commitment, and personalized service in Botswana."
        keywords="why choose jungle journeys, EMT safari advantages, professional safari guide, sustainable safari, personalized safari experience"
      />

      {/* Hero Section */}
      <section className="relative py-32 pt-24 overflow-hidden" data-testid="why-us-hero">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/elephant-encounter.jpg"
            alt="Safari guest enjoying a guided elephant encounter in Botswana"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl lg:text-6xl font-bold font-serif mb-6" data-testid="why-us-title">
            Why Choose Jungle Journeys
          </h1>
          <p className="text-xl lg:text-2xl max-w-4xl mx-auto opacity-90">
            We're not just another safari operator. Our commitment to safety, sustainability, and authentic experiences sets us apart in the industry.
          </p>
        </div>
      </section>

      {/* Main Features */}
      <section className="py-20 bg-background" data-testid="main-features">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">What Sets Us Apart</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Six key advantages that make Jungle Journeys the smart choice for your Botswana safari adventure.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow group" data-testid={`feature-${index}`}>
                <CardContent className="p-0">
                  <div className="w-16 h-16 mb-6 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                    <feature.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold font-serif text-foreground mb-4">{feature.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{feature.description}</p>
                  <ul className="space-y-2">
                    {feature.details.map((detail, detailIndex) => (
                      <li key={detailIndex} className="flex items-center text-sm text-muted-foreground">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                        {detail}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* EMT Advantage */}
      <section className="py-20 bg-muted" data-testid="emt-advantage">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">The EMT Advantage</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Having a licensed Advanced EMT personally lead every safari provides unparalleled safety and peace of mind.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="p-8">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h3 className="text-2xl font-bold font-serif mb-6">Professional Medical Preparedness</h3>
                    <div className="space-y-4">
                      <div className="flex items-start space-x-3">
                        <Shield className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium mb-1">Advanced Medical Training</h4>
                          <p className="text-sm text-muted-foreground">Licensed Advanced EMT with current certifications and ongoing professional development.</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Heart className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium mb-1">Comprehensive Medical Kit</h4>
                          <p className="text-sm text-muted-foreground">Professional-grade medical equipment and medications for emergency situations.</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Phone className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium mb-1">Emergency Partnerships</h4>
                          <p className="text-sm text-muted-foreground">Established relationships with medical evacuation and emergency services.</p>
                        </div>
                      </div>
                      <div className="flex items-start space-x-3">
                        <Clock className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                        <div>
                          <h4 className="font-medium mb-1">24/7 Medical Support</h4>
                          <p className="text-sm text-muted-foreground">Round-the-clock medical expertise available throughout your safari.</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                      <Shield className="w-16 h-16 text-primary" />
                    </div>
                    <h4 className="text-lg font-bold mb-2">Advanced EMT</h4>
                    <p className="text-sm text-muted-foreground">Licensed & Certified</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Client Testimonials */}
      <section className="py-20 bg-background" data-testid="testimonials">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">What Our Guests Say</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real experiences from travelers who've discovered the Jungle Journeys difference.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow" data-testid={`testimonial-${index}`}>
                <CardContent className="p-0">
                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-500">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-4 italic leading-relaxed">"{testimonial.text}"</p>
                  <div className="mb-4 p-3 bg-accent/10 rounded-lg">
                    <p className="text-sm font-medium text-primary">{testimonial.highlight}</p>
                  </div>
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center mr-3">
                      <span className="text-primary font-bold text-sm">{testimonial.name.split(' ').map(n => n[0]).join('')}</span>
                    </div>
                    <div>
                      <p className="font-semibold text-foreground">{testimonial.name}</p>
                      <p className="text-xs text-muted-foreground">{testimonial.location}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Professional Credentials */}
      <section className="py-20 bg-muted" data-testid="credentials">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Professional Credentials</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our commitment to professional standards and continuous training ensures exceptional service quality.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {credentials.map((credential, index) => (
              <Card key={index} className="text-center p-8" data-testid={`credential-${index}`}>
                <CardContent className="p-0">
                  <div className="w-16 h-16 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center">
                    <credential.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-4">{credential.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{credential.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="py-20 bg-background" data-testid="comparison">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">How We Compare</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              See how Jungle Journeys stacks up against other safari operators in Botswana.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-muted">
                    <tr>
                      <th className="text-left p-4 font-semibold">Feature</th>
                      <th className="text-center p-4 font-semibold text-primary">Jungle Journeys</th>
                      <th className="text-center p-4 font-semibold text-muted-foreground">Other Operators</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b">
                      <td className="p-4 font-medium">EMT-Led Safaris</td>
                      <td className="p-4 text-center"><div className="w-6 h-6 bg-green-500 rounded-full mx-auto flex items-center justify-center text-white text-sm"><Check className="w-4 h-4" /></div></td>
                      <td className="p-4 text-center"><div className="w-6 h-6 bg-red-500 rounded-full mx-auto flex items-center justify-center text-white text-sm"><X className="w-4 h-4" /></div></td>
                    </tr>
                    <tr className="border-b bg-muted/20">
                      <td className="p-4 font-medium">24/7 Medical Support</td>
                      <td className="p-4 text-center"><div className="w-6 h-6 bg-green-500 rounded-full mx-auto flex items-center justify-center text-white text-sm"><Check className="w-4 h-4" /></div></td>
                      <td className="p-4 text-center"><div className="w-6 h-6 bg-yellow-500 rounded-full mx-auto flex items-center justify-center text-white text-sm">~</div></td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-4 font-medium">Personalized Service</td>
                      <td className="p-4 text-center"><div className="w-6 h-6 bg-green-500 rounded-full mx-auto flex items-center justify-center text-white text-sm"><Check className="w-4 h-4" /></div></td>
                      <td className="p-4 text-center"><div className="w-6 h-6 bg-yellow-500 rounded-full mx-auto flex items-center justify-center text-white text-sm">~</div></td>
                    </tr>
                    <tr className="border-b bg-muted/20">
                      <td className="p-4 font-medium">Community Partnerships</td>
                      <td className="p-4 text-center"><div className="w-6 h-6 bg-green-500 rounded-full mx-auto flex items-center justify-center text-white text-sm"><Check className="w-4 h-4" /></div></td>
                      <td className="p-4 text-center"><div className="w-6 h-6 bg-yellow-500 rounded-full mx-auto flex items-center justify-center text-white text-sm">~</div></td>
                    </tr>
                    <tr className="border-b">
                      <td className="p-4 font-medium">Flexible Budget Options</td>
                      <td className="p-4 text-center"><div className="w-6 h-6 bg-green-500 rounded-full mx-auto flex items-center justify-center text-white text-sm"><Check className="w-4 h-4" /></div></td>
                      <td className="p-4 text-center"><div className="w-6 h-6 bg-red-500 rounded-full mx-auto flex items-center justify-center text-white text-sm"><X className="w-4 h-4" /></div></td>
                    </tr>
                    <tr className="bg-muted/20">
                      <td className="p-4 font-medium">Sustainable Practices</td>
                      <td className="p-4 text-center"><div className="w-6 h-6 bg-green-500 rounded-full mx-auto flex items-center justify-center text-white text-sm"><Check className="w-4 h-4" /></div></td>
                      <td className="p-4 text-center"><div className="w-6 h-6 bg-yellow-500 rounded-full mx-auto flex items-center justify-center text-white text-sm">~</div></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 safari-gradient text-white" data-testid="why-us-cta">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold font-serif mb-6">Experience the Jungle Journeys Difference</h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto opacity-90">
            Join the growing number of travelers who choose safety, authenticity, and personalized service for their Botswana safari adventure.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={openEnquiryModal}
              className="bg-white hover:bg-gray-100 text-primary px-8 py-4 text-lg font-semibold"
              data-testid="why-us-plan-safari"
            >
              Plan Your Safari
            </Button>
            <a 
              href={whatsappUrl}
              className="border-2 border-white hover:bg-white hover:text-primary text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center space-x-3"
              target="_blank" 
              rel="noopener noreferrer"
              data-testid="why-us-whatsapp"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.690"/>
              </svg>
              <span>Ask Questions</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
