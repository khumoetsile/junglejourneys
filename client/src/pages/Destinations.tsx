import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/lib/seo";
import { destinations } from "@/data/content";
import { ArrowRight, MapPin, Calendar, Camera, Leaf, PawPrint, Users, Trees } from "lucide-react";

export default function Destinations() {
  const openEnquiryModal = () => {
    const event = new CustomEvent('openEnquiryModal');
    window.dispatchEvent(event);
  };

  return (
    <>
      <SEO 
        title="Safari Destinations | Jungle Journeys Mobile Safaris"
        description="Explore Botswana's premier safari destinations: Okavango Delta, Chobe National Park, Moremi Game Reserve, and more. EMT-led safaris to Africa's most spectacular wildlife areas."
        keywords="Botswana destinations, Okavango Delta, Chobe National Park, Moremi Game Reserve, Khwai Concession, safari destinations"
      />

      {/* Hero Section */}
      <section className="relative py-32 pt-24 overflow-hidden" data-testid="destinations-hero">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/okavango-aerial.jpg"
            alt="Botswana safari destinations panoramic view"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl lg:text-6xl font-bold font-serif mb-6" data-testid="destinations-title">
            Discover Botswana
          </h1>
          <p className="text-xl lg:text-2xl max-w-4xl mx-auto opacity-90">
            Explore Africa's premier wildlife destinations, from the pristine waterways of the Okavango Delta to the elephant-rich landscapes of Chobe National Park.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-20 bg-background" data-testid="destinations-intro">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-8">Africa's Last Eden</h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              Botswana is home to some of Africa's most pristine and diverse ecosystems. Our carefully selected destinations offer unparalleled wildlife viewing opportunities, from the seasonal floods of the Okavango Delta to the vast herds of elephants in Chobe National Park.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Each destination offers unique experiences and wildlife encounters, ensuring that every safari with Jungle Journeys is a journey of discovery and wonder.
            </p>
          </div>
        </div>
      </section>

      {/* Destinations Grid */}
      <section className="py-20 bg-muted" data-testid="destinations-grid">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Our Safari Destinations</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From UNESCO World Heritage sites to community-managed conservancies, explore the diverse landscapes and wildlife of Botswana.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destinations.map((destination, index) => (
              <Card key={destination.id} className="overflow-hidden hover:shadow-xl transition-all duration-300 group" data-testid={`destination-card-${destination.id}`}>
                <div className="relative overflow-hidden">
                  <img 
                    src={destination.image}
                    alt={`${destination.title} - ${destination.shortDescription}`}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute top-4 right-4 bg-black/70 text-white px-3 py-1 rounded-full text-sm">
                    Best: {destination.bestTime.split(' ')[0]}-{destination.bestTime.split(' ')[2]}
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold font-serif text-foreground mb-3">{destination.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">{destination.shortDescription}</p>
                  
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="w-4 h-4 mr-2" />
                      <span>{destination.highlights[0]}</span>
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>Best time: {destination.bestTime}</span>
                    </div>
                    <div className="flex items-center text-sm text-muted-foreground">
                      <Camera className="w-4 h-4 mr-2" />
                      <span>{destination.wildlife.slice(0, 3).join(', ')}</span>
                    </div>
                  </div>

                  <Button asChild className="w-full group">
                    <Link href={`/destinations/${destination.slug}`} data-testid={`destination-link-${destination.id}`}>
                      Explore Destination 
                      <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Destination Highlights */}
      <section className="py-20 bg-background" data-testid="destination-highlights">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Why Choose Botswana?</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Botswana offers some of the most pristine and diverse wildlife experiences on the African continent.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center" data-testid="highlight-conservation">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <Leaf className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-bold mb-3">Conservation Success</h3>
              <p className="text-muted-foreground text-sm">Over 40% of the country is protected as parks and reserves, ensuring pristine wilderness.</p>
            </div>

            <div className="text-center" data-testid="highlight-wildlife">
              <div className="w-16 h-16 mx-auto mb-4 bg-secondary/10 rounded-full flex items-center justify-center">
                <PawPrint className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-lg font-bold mb-3">Incredible Wildlife</h3>
              <p className="text-muted-foreground text-sm">Home to Africa's largest elephant population and exceptional predator viewing.</p>
            </div>

            <div className="text-center" data-testid="highlight-low-impact">
              <div className="w-16 h-16 mx-auto mb-4 bg-accent/20 rounded-full flex items-center justify-center">
                <Users className="w-8 h-8 text-accent-foreground" />
              </div>
              <h3 className="text-lg font-bold mb-3">Low-Impact Tourism</h3>
              <p className="text-muted-foreground text-sm">Sustainable tourism model that limits visitor numbers for authentic experiences.</p>
            </div>

            <div className="text-center" data-testid="highlight-diversity">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <Trees className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-bold mb-3">Diverse Ecosystems</h3>
              <p className="text-muted-foreground text-sm">From wetlands to deserts, experience dramatically different landscapes and wildlife.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 safari-gradient text-white" data-testid="destinations-cta">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold font-serif mb-6">Ready to Explore Botswana?</h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto opacity-90">
            Let us create the perfect itinerary combining your favorite destinations for an unforgettable safari experience.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={openEnquiryModal}
              className="bg-white hover:bg-gray-100 text-primary px-8 py-4 text-lg font-semibold"
              data-testid="destinations-plan-safari"
            >
              Plan Your Safari
            </Button>
            <Button asChild variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg font-semibold">
              <Link href="/packages" data-testid="destinations-view-packages">View Safari Packages</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
