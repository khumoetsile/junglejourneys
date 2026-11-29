import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/lib/seo";
import { safariTypes, destinations } from "@/data/content";
import { Check, ArrowLeft, Calendar, Users, Star, MapPin, Target, Gem } from "lucide-react";

export default function CustomSafaris() {
  const customSafari = safariTypes.find(s => s.id === "custom");
  
  const openEnquiryModal = () => {
    const event = new CustomEvent('openEnquiryModal');
    window.dispatchEvent(event);
  };

  if (!customSafari) return null;

  const whatsappUrl = "https://wa.me/26776724642?text=Hi%20Jungle%20Journeys,%20I'd%20like%20to%20enquire%20about%20custom%20safari%20experiences.";

  return (
    <>
      <SEO 
        title="Custom Tailor-Made Safaris | Jungle Journeys Mobile Safaris"
        description="Design your perfect safari experience in Botswana. Flexible durations, multiple destinations, luxury upgrades available. EMT-led custom safaris for families and groups."
        keywords="custom safari Botswana, tailor-made safari, luxury safari, private safari, family safari, multi-destination safari"
      />

      {/* Hero Section */}
      <section className="relative py-32 pt-24 overflow-hidden" data-testid="custom-safari-hero">
        <div className="absolute inset-0 z-0">
          <img 
            src={customSafari.image}
            alt="Luxury custom safari experience in Botswana with private guide"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="mb-8">
            <Link href="/safaris" className="inline-flex items-center text-white hover:text-accent transition-colors" data-testid="back-to-safaris">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Safari Types
            </Link>
          </nav>
          
          <div className="text-white max-w-4xl">
            <h1 className="text-4xl lg:text-6xl font-bold font-serif mb-6" data-testid="custom-safari-title">
              {customSafari.title}
            </h1>
            <p className="text-xl lg:text-2xl opacity-90 leading-relaxed">
              {customSafari.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <div className="flex items-center space-x-2 glass-morphism rounded-full px-4 py-2">
                <span className="text-2xl font-bold">{customSafari.pricing}</span>
              </div>
              <div className="flex items-center space-x-2 glass-morphism rounded-full px-4 py-2">
                <Users className="w-4 h-4" />
                <span>Any group size</span>
              </div>
              <div className="flex items-center space-x-2 glass-morphism rounded-full px-4 py-2">
                <Calendar className="w-4 h-4" />
                <span>Flexible duration</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customization Options */}
      <section className="py-20 bg-background" data-testid="customization-options">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Design Your Perfect Safari</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Every aspect of your safari can be customized to match your interests, preferences, and budget.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <Calendar className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Duration</h3>
                <p className="text-muted-foreground mb-4">Choose from 3 days to 3 weeks or longer. We'll create the perfect timeline for your adventure.</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• 3-5 days: Taste of Botswana</li>
                  <li>• 7-10 days: Classic safari experience</li>
                  <li>• 14+ days: Ultimate exploration</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Destinations</h3>
                <p className="text-muted-foreground mb-4">Select single or multiple destinations based on your wildlife and landscape interests.</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Single destination focus</li>
                  <li>• Multi-park combinations</li>
                  <li>• Regional circuits</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <Star className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Accommodation</h3>
                <p className="text-muted-foreground mb-4">From comfortable camping to luxury lodge combinations - you choose your comfort level.</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Mobile camping</li>
                  <li>• Permanent camps</li>
                  <li>• Lodge combinations</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <Users className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-3">Group Size</h3>
                <p className="text-muted-foreground mb-4">Private safaris for couples, family adventures, or larger group expeditions.</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Private couple safaris</li>
                  <li>• Family-friendly options</li>
                  <li>• Group adventures</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <Target className="w-10 h-10 mx-auto mb-4 text-primary" />
                <h3 className="text-xl font-bold mb-3">Special Interests</h3>
                <p className="text-muted-foreground mb-4">Focus on photography, birding, cultural experiences, or specific wildlife sightings.</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Photography safaris</li>
                  <li>• Birding expeditions</li>
                  <li>• Cultural immersion</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <Gem className="w-10 h-10 mx-auto mb-4 text-primary" />
                <h3 className="text-xl font-bold mb-3">Luxury Upgrades</h3>
                <p className="text-muted-foreground mb-4">Add premium touches like private vehicles, spa treatments, or helicopter transfers.</p>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Private guide & vehicle</li>
                  <li>• Scenic flights</li>
                  <li>• Luxury amenities</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Destination Options */}
      <section className="py-20 bg-muted" data-testid="destination-options">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Choose Your Destinations</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Combine multiple destinations for the ultimate Botswana safari experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.slice(0, 6).map((destination, index) => (
              <Card key={destination.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                <img 
                  src={destination.image}
                  alt={destination.title}
                  className="w-full h-40 object-cover"
                />
                <CardContent className="p-4">
                  <h3 className="font-bold mb-2">{destination.title}</h3>
                  <p className="text-sm text-muted-foreground mb-3">{destination.shortDescription}</p>
                  <div className="flex justify-between items-center">
                    <span className="text-xs text-primary">Best: {destination.bestTime}</span>
                    <Link 
                      href={`/destinations/${destination.slug}`}
                      className="text-xs text-primary hover:underline"
                      data-testid={`destination-link-${destination.id}`}
                    >
                      Learn More →
                    </Link>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Safari Examples */}
      <section className="py-20 bg-background" data-testid="safari-examples">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Popular Custom Safari Ideas</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Get inspired by these popular custom safari combinations.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            <Card className="p-6">
              <CardContent className="p-0">
                <h3 className="text-xl font-bold mb-4">Family Safari Adventure</h3>
                <div className="text-sm text-muted-foreground mb-4">
                  <span className="font-medium">Duration:</span> 10 Days | <span className="font-medium">Best for:</span> Families with children 8+
                </div>
                <p className="text-muted-foreground mb-4">
                  Child-friendly accommodations, educational activities, and shorter driving distances make this perfect for families.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center"><Check className="w-4 h-4 text-primary mr-2" /> Chobe National Park (elephants)</li>
                  <li className="flex items-center"><Check className="w-4 h-4 text-primary mr-2" /> Moremi Game Reserve (big cats)</li>
                  <li className="flex items-center"><Check className="w-4 h-4 text-primary mr-2" /> Cultural village visits</li>
                  <li className="flex items-center"><Check className="w-4 h-4 text-primary mr-2" /> Family-friendly camps</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <h3 className="text-xl font-bold mb-4">Photography Expedition</h3>
                <div className="text-sm text-muted-foreground mb-4">
                  <span className="font-medium">Duration:</span> 14 Days | <span className="font-medium">Best for:</span> Serious photographers
                </div>
                <p className="text-muted-foreground mb-4">
                  Early morning and late afternoon shoots, specialized hides, and patient guides for the perfect shot.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center"><Check className="w-4 h-4 text-primary mr-2" /> Okavango Delta (water scenes)</li>
                  <li className="flex items-center"><Check className="w-4 h-4 text-primary mr-2" /> Moremi (predator action)</li>
                  <li className="flex items-center"><Check className="w-4 h-4 text-primary mr-2" /> Makgadikgadi Pans (landscapes)</li>
                  <li className="flex items-center"><Check className="w-4 h-4 text-primary mr-2" /> Specialized photography guide</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <h3 className="text-xl font-bold mb-4">Luxury Honeymoon Safari</h3>
                <div className="text-sm text-muted-foreground mb-4">
                  <span className="font-medium">Duration:</span> 7 Days | <span className="font-medium">Best for:</span> Romantic getaway
                </div>
                <p className="text-muted-foreground mb-4">
                  Private guide, luxury accommodations, and romantic touches create an unforgettable honeymoon experience.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center"><Check className="w-4 h-4 text-primary mr-2" /> Private luxury camp</li>
                  <li className="flex items-center"><Check className="w-4 h-4 text-primary mr-2" /> Mokoro sunset trips</li>
                  <li className="flex items-center"><Check className="w-4 h-4 text-primary mr-2" /> Champagne bush dinners</li>
                  <li className="flex items-center"><Check className="w-4 h-4 text-primary mr-2" /> Scenic helicopter flights</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <h3 className="text-xl font-bold mb-4">Ultimate Botswana Circuit</h3>
                <div className="text-sm text-muted-foreground mb-4">
                  <span className="font-medium">Duration:</span> 21 Days | <span className="font-medium">Best for:</span> Complete exploration
                </div>
                <p className="text-muted-foreground mb-4">
                  Experience all of Botswana's major ecosystems from the Kalahari to the Delta in one comprehensive journey.
                </p>
                <ul className="space-y-2 text-sm">
                  <li className="flex items-center"><Check className="w-4 h-4 text-primary mr-2" /> All six major destinations</li>
                  <li className="flex items-center"><Check className="w-4 h-4 text-primary mr-2" /> Seasonal wildlife migration</li>
                  <li className="flex items-center"><Check className="w-4 h-4 text-primary mr-2" /> Cultural immersion</li>
                  <li className="flex items-center"><Check className="w-4 h-4 text-primary mr-2" /> Mix of camping & lodges</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Planning Process */}
      <section className="py-20 bg-muted" data-testid="planning-process">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">How We Create Your Custom Safari</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our collaborative planning process ensures your safari exceeds expectations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold">1</div>
              <h3 className="text-lg font-bold mb-3">Consultation</h3>
              <p className="text-muted-foreground text-sm">We discuss your interests, budget, travel dates, and special requirements.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold">2</div>
              <h3 className="text-lg font-bold mb-3">Design</h3>
              <p className="text-muted-foreground text-sm">Our team creates a detailed itinerary with destinations, accommodations, and activities.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold">3</div>
              <h3 className="text-lg font-bold mb-3">Refine</h3>
              <p className="text-muted-foreground text-sm">We refine the itinerary based on your feedback until it's perfect.</p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold">4</div>
              <h3 className="text-lg font-bold mb-3">Experience</h3>
              <p className="text-muted-foreground text-sm">Enjoy your perfectly crafted safari with our EMT-led professional team.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Call to Action */}
      <section className="py-20 safari-gradient text-white" data-testid="custom-safari-cta">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold font-serif mb-6">Start Designing Your Dream Safari</h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto opacity-90">
            Let us create a unique safari experience tailored exactly to your interests, preferences, and dreams of African adventure.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={openEnquiryModal}
              className="bg-white hover:bg-gray-100 text-primary px-8 py-4 text-lg font-semibold"
              data-testid="custom-safari-enquire"
            >
              Start Planning Now
            </Button>
            <a 
              href={whatsappUrl}
              className="border-2 border-white hover:bg-white hover:text-primary text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center space-x-3"
              target="_blank" 
              rel="noopener noreferrer"
              data-testid="custom-safari-whatsapp"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.690"/>
              </svg>
              <span>Discuss on WhatsApp</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
