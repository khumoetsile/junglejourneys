import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/lib/seo";
import { packages } from "@/data/content";
import { ArrowRight, Check, Clock, Users, MapPin, Star, Tent, DollarSign, ClipboardList, HeartPulse, Target, Handshake, Phone } from "lucide-react";

export default function Packages() {
  const openEnquiryModal = () => {
    const event = new CustomEvent('openEnquiryModal');
    window.dispatchEvent(event);
  };

  const whatsappUrl = "https://wa.me/26776724642?text=Hi%20Jungle%20Journeys,%20I'd%20like%20to%20enquire%20about%20safari%20packages.";

  return (
    <>
      <SEO 
        title="Safari Packages | Jungle Journeys Mobile Safaris"
        description="Featured safari packages in Botswana with detailed itineraries, inclusions, and pricing. Budget safaris to luxury custom experiences, all EMT-led for safety."
        keywords="Botswana safari packages, mobile safari itineraries, budget safari Botswana, custom safari packages, Moremi Khwai safari"
      />

      {/* Hero Section */}
      <section className="relative py-32 pt-24 overflow-hidden" data-testid="packages-hero">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/impalas-waterhole.jpg"
            alt="Impalas gathered at a waterhole on a Botswana safari"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl lg:text-6xl font-bold font-serif mb-6" data-testid="packages-title">
            Safari Packages
          </h1>
          <p className="text-xl lg:text-2xl max-w-4xl mx-auto opacity-90">
            Carefully curated safari experiences showcasing the best of Botswana's wildlife and landscapes with detailed itineraries and transparent pricing.
          </p>
        </div>
      </section>

      {/* Featured Packages */}
      <section className="py-20 bg-background" data-testid="featured-packages">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Featured Safari Packages</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our most popular safari experiences, each designed to provide exceptional value and unforgettable memories.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {packages.map((pkg, index) => (
              <Card key={pkg.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300" data-testid={`package-${pkg.id}`}>
                <div className="relative">
                  <img 
                    src={pkg.image}
                    alt={`${pkg.title} safari package in Botswana`}
                    className="w-full h-64 object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-primary text-primary-foreground px-3 py-1 rounded-full text-sm font-medium">
                    {pkg.type}
                  </div>
                  <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm font-medium">
                    {pkg.duration}
                  </div>
                </div>
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold font-serif text-foreground mb-4">{pkg.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {pkg.description}
                  </p>
                  
                  <div className="space-y-6 mb-8">
                    <div>
                      <h4 className="text-lg font-semibold text-foreground mb-3">What's Included</h4>
                      <div className="space-y-2">
                        {pkg.inclusions.map((inclusion, inclusionIndex) => (
                          <div key={inclusionIndex} className="flex items-start space-x-3">
                            <Check className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                            <span className="text-sm text-muted-foreground">{inclusion}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {pkg.itinerary && (
                      <div>
                        <h4 className="text-lg font-semibold text-foreground mb-3">Sample Itinerary</h4>
                        <div className="space-y-3">
                          {pkg.itinerary.map((day, dayIndex) => (
                            <Card key={dayIndex} className="p-4 bg-muted/50">
                              <div className="flex items-start space-x-3">
                                <div className="w-8 h-8 bg-primary rounded-full flex items-center justify-center text-white text-sm font-bold">
                                  {day.day}
                                </div>
                                <div className="flex-1">
                                  <h5 className="font-medium text-foreground mb-1">{day.title}</h5>
                                  <p className="text-sm text-muted-foreground">{day.description}</p>
                                </div>
                              </div>
                            </Card>
                          ))}
                        </div>
                      </div>
                    )}

                    {pkg.destinations && (
                      <div>
                        <h4 className="text-lg font-semibold text-foreground mb-3">Available Destinations</h4>
                        <div className="grid grid-cols-2 gap-2">
                          {pkg.destinations.map((destination, destIndex) => (
                            <div key={destIndex} className="flex items-center space-x-2">
                              <MapPin className="w-4 h-4 text-primary" />
                              <span className="text-sm text-muted-foreground">{destination}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t">
                    <div>
                      <span className="text-2xl font-bold text-primary">{pkg.price}</span>
                      <span className="text-muted-foreground"> / person</span>
                    </div>
                    <Button 
                      onClick={openEnquiryModal}
                      className="bg-primary hover:bg-primary/90 text-primary-foreground"
                      data-testid={`package-enquire-${pkg.id}`}
                    >
                      Book This Package
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Package Types */}
      <section className="py-20 bg-muted" data-testid="package-types">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Choose Your Safari Style</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We offer various safari styles to match every budget, interest, and travel preference.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <Tent className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-3">Budget Safaris</h3>
                <p className="text-sm text-muted-foreground mb-4">Comfortable camping with shared facilities and authentic bush experiences.</p>
                <Link href="/safaris/budget" className="text-primary hover:underline text-sm font-medium">
                  Learn More →
                </Link>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-16 h-16 mx-auto mb-4 bg-secondary/10 rounded-full flex items-center justify-center">
                  <Star className="w-8 h-8 text-secondary" />
                </div>
                <h3 className="text-lg font-bold mb-3">Custom Safaris</h3>
                <p className="text-sm text-muted-foreground mb-4">Tailor-made experiences designed around your specific interests and preferences.</p>
                <Link href="/safaris/custom" className="text-primary hover:underline text-sm font-medium">
                  Learn More →
                </Link>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-16 h-16 mx-auto mb-4 bg-accent/20 rounded-full flex items-center justify-center">
                  <Clock className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-3">Day Trips</h3>
                <p className="text-sm text-muted-foreground mb-4">Perfect for time-limited visitors or those wanting a taste of safari life.</p>
                <Link href="/safaris/day-trips" className="text-primary hover:underline text-sm font-medium">
                  Learn More →
                </Link>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <Users className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-lg font-bold mb-3">Corporate Groups</h3>
                <p className="text-sm text-muted-foreground mb-4">Team-building and incentive travel with professional logistics support.</p>
                <Link href="/safaris/corporate" className="text-primary hover:underline text-sm font-medium">
                  Learn More →
                </Link>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Package Benefits */}
      <section className="py-20 bg-background" data-testid="package-benefits">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Why Book a Package?</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our safari packages provide exceptional value, convenience, and peace of mind for your Botswana adventure.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <DollarSign className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Better Value</h3>
              <p className="text-muted-foreground">Package pricing offers significant savings compared to booking components separately.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-secondary/10 rounded-full flex items-center justify-center">
                <ClipboardList className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Hassle-Free Planning</h3>
              <p className="text-muted-foreground">Everything is organized for you - accommodation, meals, activities, and transportation.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-accent/20 rounded-full flex items-center justify-center">
                <HeartPulse className="w-8 h-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-3">EMT Safety Included</h3>
              <p className="text-muted-foreground">Professional medical support and safety protocols included in every package.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Proven Itineraries</h3>
              <p className="text-muted-foreground">Time-tested routes and timing optimized for the best wildlife viewing experiences.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-secondary/10 rounded-full flex items-center justify-center">
                <Handshake className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Local Expertise</h3>
              <p className="text-muted-foreground">Benefit from our deep local knowledge and established relationships with communities.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-accent/20 rounded-full flex items-center justify-center">
                <Phone className="w-8 h-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-bold mb-3">24/7 Support</h3>
              <p className="text-muted-foreground">Round-the-clock assistance throughout your safari with dedicated support team.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Package Process */}
      <section className="py-20 bg-muted" data-testid="custom-process">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Need Something Different?</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We can create a completely custom package tailored to your specific requirements and interests.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold">1</div>
              <h3 className="text-lg font-bold mb-3">Tell Us Your Dreams</h3>
              <p className="text-muted-foreground text-sm">Share your interests, budget, travel dates, and special requirements.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold">2</div>
              <h3 className="text-lg font-bold mb-3">We Design & Quote</h3>
              <p className="text-muted-foreground text-sm">Our team creates a detailed custom itinerary with transparent pricing.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold">3</div>
              <h3 className="text-lg font-bold mb-3">Refine Together</h3>
              <p className="text-muted-foreground text-sm">We refine the itinerary based on your feedback until it's perfect.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold">4</div>
              <h3 className="text-lg font-bold mb-3">Book & Enjoy</h3>
              <p className="text-muted-foreground text-sm">Confirm your custom package and enjoy your perfectly crafted safari.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 safari-gradient text-white" data-testid="packages-cta">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold font-serif mb-6">Ready to Book Your Safari?</h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto opacity-90">
            Choose from our featured packages or let us create a custom experience just for you. Every safari is EMT-led for your safety and peace of mind.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={openEnquiryModal}
              className="bg-white hover:bg-gray-100 text-primary px-8 py-4 text-lg font-semibold"
              data-testid="packages-enquire"
            >
              Get Custom Quote
            </Button>
            <a 
              href={whatsappUrl}
              className="border-2 border-white hover:bg-white hover:text-primary text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center space-x-3"
              target="_blank" 
              rel="noopener noreferrer"
              data-testid="packages-whatsapp"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.690"/>
              </svg>
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
