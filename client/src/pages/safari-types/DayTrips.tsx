import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/lib/seo";
import { safariTypes } from "@/data/content";
import { Check, ArrowLeft, Clock, MapPin, Users } from "lucide-react";

export default function DayTrips() {
  const dayTripSafari = safariTypes.find(s => s.id === "day-trips");
  
  const openEnquiryModal = () => {
    const event = new CustomEvent('openEnquiryModal');
    window.dispatchEvent(event);
  };

  if (!dayTripSafari) return null;

  const whatsappUrl = "https://wa.me/26776986450?text=Hi%20Jungle%20Journeys,%20I'd%20like%20to%20enquire%20about%20day%20trips%20and%20short%20excursions.";

  const dayTripOptions = [
    {
      title: "Moremi Half-Day Game Drive",
      duration: "4-5 hours",
      price: "From $120",
      description: "Perfect introduction to Botswana's wildlife with early morning or late afternoon game drives.",
      highlights: ["Big cat sightings", "Bird watching", "Professional guide", "Light refreshments"],
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
    },
    {
      title: "Chobe River Day Trip",
      duration: "8 hours",
      price: "From $180",
      description: "Combine land and water game viewing with boat cruise and game drive in Chobe National Park.",
      highlights: ["Elephant herds", "River cruise", "Game drive", "Lunch included"],
      image: "https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
    },
    {
      title: "Okavango Delta Mokoro Experience",
      duration: "6 hours",
      price: "From $150",
      description: "Traditional dugout canoe experience through the pristine waterways of the Okavango Delta.",
      highlights: ["Mokoro canoeing", "Walking safari", "Delta ecosystem", "Traditional guide"],
      image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
    },
    {
      title: "Cultural Village Experience",
      duration: "3-4 hours",
      price: "From $80",
      description: "Visit local communities and learn about traditional Botswana culture and customs.",
      highlights: ["Village tour", "Traditional crafts", "Cultural exchange", "Local lunch"],
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
    },
    {
      title: "Scenic Flight & Game Drive",
      duration: "5-6 hours",
      price: "From $350",
      description: "Aerial views of the Delta followed by ground-level wildlife viewing for the ultimate perspective.",
      highlights: ["Scenic flight", "Aerial photography", "Game drive", "Unique perspectives"],
      image: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
    },
    {
      title: "Sunset Safari & Dinner",
      duration: "5-6 hours",
      price: "From $200",
      description: "Evening game drive followed by traditional bush dinner under the African stars.",
      highlights: ["Sunset viewing", "Night sounds", "Bush dinner", "Stargazing"],
      image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
    }
  ];

  return (
    <>
      <SEO 
        title="Day Trips & Short Excursions | Jungle Journeys Mobile Safaris"
        description="Perfect for locals or time-limited visitors. Half-day and full-day safari experiences in Botswana. Professional EMT-led guides with pickup/drop-off included."
        keywords="Botswana day trips, half day safari, short safari excursions, day game drives, cultural day trips, mokoro day trips"
      />

      {/* Hero Section */}
      <section className="relative py-32 pt-24 overflow-hidden" data-testid="day-trips-hero">
        <div className="absolute inset-0 z-0">
          <img 
            src={dayTripSafari.image}
            alt="Day safari excursions in Botswana with professional guides"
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
            <h1 className="text-4xl lg:text-6xl font-bold font-serif mb-6" data-testid="day-trips-title">
              {dayTripSafari.title}
            </h1>
            <p className="text-xl lg:text-2xl opacity-90 leading-relaxed">
              {dayTripSafari.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <div className="flex items-center space-x-2 glass-morphism rounded-full px-4 py-2">
                <span className="text-2xl font-bold">{dayTripSafari.pricing}</span>
              </div>
              <div className="flex items-center space-x-2 glass-morphism rounded-full px-4 py-2">
                <Clock className="w-4 h-4" />
                <span>3-8 hours</span>
              </div>
              <div className="flex items-center space-x-2 glass-morphism rounded-full px-4 py-2">
                <Users className="w-4 h-4" />
                <span>Any group size</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Day Trip Options */}
      <section className="py-20 bg-background" data-testid="day-trip-options">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Popular Day Trip Experiences</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Choose from our selection of half-day and full-day safari experiences, each designed to showcase the best of Botswana's wildlife and culture.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {dayTripOptions.map((trip, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow duration-300" data-testid={`day-trip-${index}`}>
                <img 
                  src={trip.image}
                  alt={trip.title}
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-bold font-serif">{trip.title}</h3>
                    <span className="text-sm font-bold text-primary">{trip.price}</span>
                  </div>
                  
                  <div className="flex items-center text-sm text-muted-foreground mb-3">
                    <Clock className="w-4 h-4 mr-2" />
                    <span>{trip.duration}</span>
                  </div>
                  
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                    {trip.description}
                  </p>
                  
                  <ul className="space-y-1 mb-4">
                    {trip.highlights.map((highlight, highlightIndex) => (
                      <li key={highlightIndex} className="flex items-center text-xs">
                        <Check className="w-3 h-3 text-primary mr-2 flex-shrink-0" />
                        {highlight}
                      </li>
                    ))}
                  </ul>

                  <Button 
                    onClick={openEnquiryModal}
                    className="w-full"
                    size="sm"
                    data-testid={`day-trip-enquire-${index}`}
                  >
                    Book This Trip
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* What's Included */}
      <section className="py-20 bg-muted" data-testid="whats-included">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">What's Included in Every Day Trip</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Professional service and attention to detail in every short excursion.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center" data-testid="included-transport">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-3xl">🚗</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Transport</h3>
              <p className="text-muted-foreground">Pick-up and drop-off from Maun accommodation or airport in comfortable safari vehicles.</p>
            </div>

            <div className="text-center" data-testid="included-guide">
              <div className="w-16 h-16 mx-auto mb-4 bg-secondary/10 rounded-full flex items-center justify-center">
                <span className="text-3xl">🗺️</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Professional Guide</h3>
              <p className="text-muted-foreground">Experienced, knowledgeable guides with EMT safety oversight and local wildlife expertise.</p>
            </div>

            <div className="text-center" data-testid="included-refreshments">
              <div className="w-16 h-16 mx-auto mb-4 bg-accent/20 rounded-full flex items-center justify-center">
                <span className="text-3xl">🥤</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Refreshments</h3>
              <p className="text-muted-foreground">Light refreshments, water, and meals (depending on trip duration) provided throughout the day.</p>
            </div>

            <div className="text-center" data-testid="included-fees">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <span className="text-3xl">🎫</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Park Fees</h3>
              <p className="text-muted-foreground">All necessary park entrance fees and permits included in the quoted price.</p>
            </div>

            <div className="text-center" data-testid="included-equipment">
              <div className="w-16 h-16 mx-auto mb-4 bg-secondary/10 rounded-full flex items-center justify-center">
                <span className="text-3xl">🔭</span>
              </div>
              <h3 className="text-xl font-bold mb-3">Equipment</h3>
              <p className="text-muted-foreground">Binoculars, field guides, and safety equipment provided for enhanced wildlife viewing.</p>
            </div>

            <div className="text-center" data-testid="included-safety">
              <div className="w-16 h-16 mx-auto mb-4 bg-accent/20 rounded-full flex items-center justify-center">
                <span className="text-3xl">🏥</span>
              </div>
              <h3 className="text-xl font-bold mb-3">EMT Safety</h3>
              <p className="text-muted-foreground">Advanced medical emergency preparedness and safety protocols on every excursion.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Perfect For */}
      <section className="py-20 bg-background" data-testid="perfect-for">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Perfect For</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Day trips and short excursions are ideal for various types of travelers.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6">
              <CardContent className="p-0">
                <span className="text-4xl mb-4 block">🏢</span>
                <h3 className="text-lg font-bold mb-3">Business Travelers</h3>
                <p className="text-sm text-muted-foreground">Make the most of limited time with efficient wildlife experiences between meetings.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <span className="text-4xl mb-4 block">🏠</span>
                <h3 className="text-lg font-bold mb-3">Botswana Residents</h3>
                <p className="text-sm text-muted-foreground">Explore your own country's incredible wildlife without overnight camping requirements.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <span className="text-4xl mb-4 block">✈️</span>
                <h3 className="text-lg font-bold mb-3">Transit Passengers</h3>
                <p className="text-sm text-muted-foreground">Extended layovers in Maun can become mini-safari adventures with careful timing.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <span className="text-4xl mb-4 block">👨‍👩‍👧‍👦</span>
                <h3 className="text-lg font-bold mb-3">Families</h3>
                <p className="text-sm text-muted-foreground">Test the waters with shorter safari experiences before committing to multi-day adventures.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Booking Information */}
      <section className="py-20 bg-muted" data-testid="booking-info">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Booking Information</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Flexible booking options to accommodate your schedule and travel plans.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6">
              <CardContent className="p-0">
                <Clock className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-lg font-bold mb-3">Advance Booking</h3>
                <p className="text-muted-foreground text-sm mb-3">
                  Book 24-48 hours in advance for guaranteed availability, especially during peak seasons.
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Peak season: 48-72 hours advance</li>
                  <li>• Low season: 24 hours advance</li>
                  <li>• Group bookings: 7 days advance</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <MapPin className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-lg font-bold mb-3">Pickup Locations</h3>
                <p className="text-muted-foreground text-sm mb-3">
                  Convenient pickup from various locations in and around Maun.
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Maun Airport</li>
                  <li>• Hotels & lodges</li>
                  <li>• Private accommodations</li>
                  <li>• Central Maun locations</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <Users className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-lg font-bold mb-3">Group Sizes</h3>
                <p className="text-muted-foreground text-sm mb-3">
                  Flexible group accommodations from solo travelers to large groups.
                </p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Solo travelers welcome</li>
                  <li>• Private group options</li>
                  <li>• Shared group discounts</li>
                  <li>• Corporate group rates</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 safari-gradient text-white" data-testid="day-trips-cta">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold font-serif mb-6">Book Your Day Safari Adventure</h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto opacity-90">
            Experience Botswana's incredible wildlife and culture in just a few hours. Perfect for tight schedules or those wanting a taste of safari life.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={openEnquiryModal}
              className="bg-white hover:bg-gray-100 text-primary px-8 py-4 text-lg font-semibold"
              data-testid="day-trips-enquire"
            >
              Book Your Day Trip
            </Button>
            <a 
              href={whatsappUrl}
              className="border-2 border-white hover:bg-white hover:text-primary text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center space-x-3"
              target="_blank" 
              rel="noopener noreferrer"
              data-testid="day-trips-whatsapp"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.690"/>
              </svg>
              <span>Quick WhatsApp Booking</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
