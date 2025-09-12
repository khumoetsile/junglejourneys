import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/lib/seo";
import { ArrowRight, Check, Star } from "lucide-react";

export default function Home() {
  const whatsappUrl = "https://wa.me/26776986450?text=Hi%20Jungle%20Journeys,%20I'd%20like%20to%20plan%20a%20safari.";

  const openEnquiryModal = () => {
    const event = new CustomEvent('openEnquiryModal');
    window.dispatchEvent(event);
  };

  const downloadItinerary = () => {
    // TODO: Implement PDF download functionality
    alert('Sample itinerary download will be available soon!');
  };

  const services = [
    {
      title: "Budget Mobile Safaris",
      description: "Affordable adventures with dome tents, shared facilities, hearty bush cuisine, and classic game drives.",
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      features: ["Dome tents & shared ablutions", "Game drives & cultural experiences", "Professional guides & chefs"],
      link: "/safaris/budget"
    },
    {
      title: "Custom Safaris",
      description: "Tailor-made itineraries with flexible durations & destinations, perfect for families, couples, or groups.",
      image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      features: ["Personalized itineraries", "Flexible durations", "Multi-destination options"],
      link: "/safaris/custom"
    },
    {
      title: "Day Trips & Short Excursions",
      description: "Perfect for locals or time-limited visitors. Experience Botswana's highlights in half-day or full-day adventures.",
      image: "https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400",
      features: ["Half-day & full-day options", "Popular routes available", "Perfect for tight schedules"],
      link: "/safaris/day-trips"
    }
  ];

  const destinations = [
    {
      title: "Okavango Delta",
      description: "UNESCO World Heritage Site with pristine waterways and incredible wildlife diversity",
      image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      link: "/destinations/okavango-delta"
    },
    {
      title: "Chobe National Park", 
      description: "Home to Africa's largest elephant population and spectacular river cruises",
      image: "https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      link: "/destinations/chobe"
    },
    {
      title: "Moremi Game Reserve",
      description: "The predator capital of Botswana with diverse ecosystems and big cat sightings", 
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      link: "/destinations/moremi"
    }
  ];

  const features = [
    {
      icon: "🏥",
      title: "24/7 Safety & Care",
      description: "EMT-led safaris with professional medical protocols and emergency preparedness for complete peace of mind."
    },
    {
      icon: "🗺️",
      title: "Expert Local Guides",
      description: "Deep knowledge of wildlife behavior, terrain, and local culture ensures authentic and enriching experiences."
    },
    {
      icon: "⚖️",
      title: "Flexible Packages",
      description: "Options for every budget and travel style, from budget-friendly adventures to luxury custom experiences."
    },
    {
      icon: "🏕️",
      title: "Authentic Bush Comfort",
      description: "Real wilderness experiences with thoughtful touches that ensure comfort without compromising authenticity."
    },
    {
      icon: "🌱",
      title: "Sustainable Travel",
      description: "Low-impact camping practices and community partnerships that benefit local conservation efforts."
    },
    {
      icon: "❤️",
      title: "Personalized Service",
      description: "You're never just a booking number. Every guest receives individual attention and customized experiences."
    }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      country: "United Kingdom", 
      rating: 5,
      text: "The EMT-led safety approach gave us complete confidence to enjoy every moment. Rutendo's medical expertise and passion for wildlife made this the safari of a lifetime."
    },
    {
      name: "Mark Peterson",
      country: "United States",
      rating: 5,
      text: "Incredible value for money! The budget safari exceeded our expectations with professional guides, amazing wildlife sightings, and authentic bush experiences."
    },
    {
      name: "Anna Liu",
      country: "Australia",
      rating: 5,
      text: "The custom safari was perfectly tailored to our family's needs. The local guides' knowledge and the sustainable approach made it both educational and responsible."
    }
  ];

  return (
    <>
      <SEO 
        title="Jungle Journeys Mobile Safaris | EMT-Led Botswana Safaris"
        description="Mobile safaris across Okavango, Chobe, Moremi & more—personally led by a licensed Advanced EMT for unmatched safety and authentic bush experiences."
        keywords="Botswana safari, mobile safari, EMT-led safari, Okavango Delta, Chobe National Park, Moremi Game Reserve"
        image="https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=630"
      />

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16" data-testid="hero-section">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="African savanna landscape with acacia trees during golden hour sunset"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
          <div className="absolute inset-0 hero-pattern"></div>
        </div>

        <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto">
          <div className="fade-in">
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold font-serif mb-6 leading-tight" data-testid="hero-title">
              Your Adventure <span className="italic text-accent">Awaits</span>
            </h1>
            <p className="text-xl sm:text-2xl lg:text-3xl mb-8 text-gray-200 max-w-4xl mx-auto leading-relaxed" data-testid="hero-subtitle">
              Botswana mobile safaris led by an Advanced EMT for unmatched safety, comfort, and authentic wilderness experiences.
            </p>
            
            {/* Trust Badges */}
            <div className="flex flex-wrap justify-center items-center gap-6 mb-10 text-sm">
              <div className="flex items-center space-x-2 glass-morphism rounded-full px-4 py-2">
                <span>🏥</span>
                <span>EMT-Led</span>
              </div>
              <div className="flex items-center space-x-2 glass-morphism rounded-full px-4 py-2">
                <span>🗺️</span>
                <span>Local Guides</span>
              </div>
              <div className="flex items-center space-x-2 glass-morphism rounded-full px-4 py-2">
                <span>🌱</span>
                <span>Sustainable Tourism</span>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Button 
                onClick={openEnquiryModal}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-xl"
                data-testid="hero-plan-safari"
              >
                Plan Your Safari
              </Button>
              <a 
                href={whatsappUrl}
                className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-xl flex items-center space-x-3"
                target="_blank" 
                rel="noopener noreferrer"
                data-testid="hero-whatsapp"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.690"/>
                </svg>
                <span>Enquire on WhatsApp</span>
              </a>
              <Button 
                variant="outline"
                onClick={downloadItinerary}
                className="border-2 border-white hover:bg-white hover:text-foreground text-white px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105"
                data-testid="hero-download"
              >
                Download Sample Itinerary
              </Button>
            </div>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white animate-bounce">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-20 bg-background" data-testid="services-section">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold font-serif text-foreground mb-6">Safari Experiences</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose from our carefully crafted safari experiences, each designed to showcase Botswana's incredible wildlife and landscapes.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow duration-300" data-testid={`service-card-${index}`}>
                <img 
                  src={service.image}
                  alt={`${service.title} - ${service.description}`}
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold font-serif text-foreground mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <ul className="space-y-2 text-sm text-muted-foreground mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center">
                        <Check className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <Link 
                    href={service.link}
                    className="inline-flex items-center text-primary hover:text-primary/80 font-medium"
                    data-testid={`service-link-${index}`}
                  >
                    Learn More <ArrowRight className="w-4 h-4 ml-2" />
                  </Link>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Destinations Teaser */}
      <section className="py-20 bg-muted" data-testid="destinations-section">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold font-serif text-foreground mb-6">Discover Botswana</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Explore Africa's premier wildlife destinations, from the pristine waterways of the Okavango Delta to the elephant-rich landscapes of Chobe.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {destinations.map((destination, index) => (
              <Link key={index} href={destination.link} className="group cursor-pointer" data-testid={`destination-card-${index}`}>
                <div className="relative overflow-hidden rounded-xl">
                  <img 
                    src={destination.image}
                    alt={`${destination.title} - ${destination.description}`}
                    className="w-full h-80 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                    <h3 className="text-2xl font-bold font-serif mb-2">{destination.title}</h3>
                    <p className="text-gray-200 mb-3">{destination.description}</p>
                    <div className="inline-flex items-center text-accent hover:text-accent/80 font-medium">
                      Explore Destination <ArrowRight className="w-4 h-4 ml-2" />
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-4 text-lg font-semibold">
              <Link href="/destinations" data-testid="view-all-destinations">View All Destinations</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 bg-background" data-testid="features-section">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold font-serif text-foreground mb-6">Why Choose Jungle Journeys</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We're not just another safari operator. Our commitment to safety, sustainability, and authentic experiences sets us apart.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group" data-testid={`feature-${index}`}>
                <div className="w-20 h-20 mx-auto mb-6 bg-primary/10 rounded-full flex items-center justify-center group-hover:bg-primary/20 transition-colors text-4xl">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-bold font-serif text-foreground mb-4">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted" data-testid="testimonials-section">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-5xl font-bold font-serif text-foreground mb-6">What Our Guests Say</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Real experiences from travelers who've discovered the magic of Botswana with Jungle Journeys.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="p-8 shadow-lg" data-testid={`testimonial-${index}`}>
                <div className="flex items-center mb-4">
                  <div className="flex text-yellow-500">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                </div>
                <p className="text-muted-foreground mb-6 italic">"{testimonial.text}"</p>
                <div className="flex items-center">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center mr-4">
                    <span className="text-primary font-bold">{testimonial.name.split(' ').map(n => n[0]).join('')}</span>
                  </div>
                  <div>
                    <p className="font-semibold text-foreground">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.country}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 safari-gradient text-white" data-testid="cta-section">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-5xl font-bold font-serif mb-6">Ready for Your Adventure?</h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto opacity-90">
            Let's create unforgettable memories in Botswana's pristine wilderness. Our EMT-led safaris ensure your safety while you experience Africa's magic.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={openEnquiryModal}
              className="bg-white hover:bg-gray-100 text-primary px-8 py-4 text-lg font-semibold transition-all duration-300 transform hover:scale-105 shadow-xl"
              data-testid="cta-plan-safari"
            >
              Plan Your Safari Now
            </Button>
            <a 
              href={whatsappUrl}
              className="border-2 border-white hover:bg-white hover:text-primary text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 transform hover:scale-105 flex items-center space-x-3"
              target="_blank" 
              rel="noopener noreferrer"
              data-testid="cta-whatsapp"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.690"/>
              </svg>
              <span>Contact on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
