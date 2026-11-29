import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/lib/seo";
import { destinations } from "@/data/content";
import { ArrowLeft, MapPin, Calendar, Eye, Camera, Clock, Landmark, Droplet, Sailboat, Bird, PawPrint, Waves } from "lucide-react";

export default function OkavangoDelta() {
  const destination = destinations.find(d => d.id === "okavango-delta");
  
  const openEnquiryModal = () => {
    const event = new CustomEvent('openEnquiryModal');
    window.dispatchEvent(event);
  };

  if (!destination) return null;

  const whatsappUrl = "https://wa.me/26776724642?text=Hi%20Jungle%20Journeys,%20I'd%20like%20to%20enquire%20about%20Okavango%20Delta%20safaris.";

  return (
    <>
      <SEO 
        title="Okavango Delta Safaris | Jungle Journeys Mobile Safaris"
        description="Explore the UNESCO-listed Okavango Delta—mokoro channels, big game, and pristine wilderness on EMT-led mobile safaris from Maun, Botswana."
        keywords="Okavango Delta safari, mokoro trips, UNESCO World Heritage site, wetland safari, Botswana Delta"
      />

      {/* Hero Section */}
      <section className="relative py-32 pt-24 overflow-hidden" data-testid="okavango-hero">
        <div className="absolute inset-0 z-0">
          <img 
            src={destination.image}
            alt="Okavango Delta waterways with mokoro boats and wildlife"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="mb-8">
            <Link href="/destinations" className="inline-flex items-center text-white hover:text-accent transition-colors" data-testid="back-to-destinations">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Destinations
            </Link>
          </nav>
          
          <div className="text-white max-w-4xl">
            <h1 className="text-4xl lg:text-6xl font-bold font-serif mb-6" data-testid="okavango-title">
              {destination.title}
            </h1>
            <p className="text-xl lg:text-2xl opacity-90 leading-relaxed mb-8">
              {destination.description}
            </p>
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center space-x-2 glass-morphism rounded-full px-4 py-2">
                <Calendar className="w-4 h-4" />
                <span>Best: {destination.bestTime}</span>
              </div>
              <div className="flex items-center space-x-2 glass-morphism rounded-full px-4 py-2">
                <MapPin className="w-4 h-4" />
                <span>UNESCO World Heritage Site</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Destination Overview */}
      <section className="py-20 bg-background" data-testid="okavango-overview">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">The Okavango Experience</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
                <p>
                  The Okavango Delta is one of the world's largest inland deltas and a UNESCO World Heritage Site. This pristine wilderness area is formed by the Okavango River as it spreads across the Kalahari Desert, creating a unique ecosystem of waterways, islands, and floodplains.
                </p>
                <p>
                  What makes the Okavango truly special is its seasonal transformation. Annual floods from Angola create an ever-changing landscape where wildlife concentrates around permanent water sources during the dry season, offering spectacular viewing opportunities.
                </p>
                <p>
                  The traditional mokoro (dugout canoe) remains the best way to explore the quieter channels, allowing you to glide silently through crystal-clear waters while observing elephants, hippos, and countless bird species in their natural habitat.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="/images/okavango-aerial.jpg"
                alt="Aerial view of the Okavango Delta waterways"
                className="rounded-lg object-cover h-48"
              />
              <img 
                src="/images/hippo-sunset.jpg"
                alt="Hippopotamus crossing a Botswana waterway at sunset"
                className="rounded-lg object-cover h-48 mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 bg-muted" data-testid="okavango-highlights">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Delta Highlights</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover what makes the Okavango Delta one of Africa's most spectacular wildlife destinations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destination.highlights.map((highlight, index) => (
              <Card key={index} className="text-center p-6" data-testid={`highlight-${index}`}>
                <CardContent className="p-0">
                  <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                    {index === 0 ? <Landmark className="w-8 h-8 text-primary" /> : index === 1 ? <Droplet className="w-8 h-8 text-primary" /> : index === 2 ? <Sailboat className="w-8 h-8 text-primary" /> :
                     index === 3 ? <Bird className="w-8 h-8 text-primary" /> : index === 4 ? <PawPrint className="w-8 h-8 text-primary" /> : <Waves className="w-8 h-8 text-primary" />}
                  </div>
                  <h3 className="text-lg font-bold mb-3">{highlight}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Wildlife & Activities */}
      <section className="py-20 bg-background" data-testid="okavango-wildlife">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold font-serif text-foreground mb-8">Wildlife to Expect</h2>
              <div className="grid grid-cols-2 gap-4">
                {destination.wildlife.map((animal, index) => (
                  <div key={index} className="flex items-center space-x-3" data-testid={`wildlife-${index}`}>
                    <Eye className="w-4 h-4 text-primary" />
                    <span className="text-muted-foreground">{animal}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold font-serif text-foreground mb-8">Activities & Experiences</h2>
              <div className="space-y-4">
                {destination.activities.map((activity, index) => (
                  <Card key={index} className="p-4" data-testid={`activity-${index}`}>
                    <CardContent className="p-0">
                      <div className="flex items-center space-x-3">
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                          <Camera className="w-4 h-4 text-primary" />
                        </div>
                        <span className="font-medium">{activity}</span>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Best Time to Visit */}
      <section className="py-20 bg-muted" data-testid="okavango-timing">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">When to Visit</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The Okavango Delta offers unique experiences throughout the year, with each season bringing different wildlife viewing opportunities.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6">
              <CardContent className="p-0">
                <Clock className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-lg font-bold mb-3">May - September (Dry Season)</h3>
                <p className="text-muted-foreground text-sm mb-3">Best overall wildlife viewing with animals concentrated around water sources.</p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Excellent game viewing</li>
                  <li>• Pleasant temperatures</li>
                  <li>• Clear skies for photography</li>
                  <li>• Peak mokoro season</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <Clock className="w-8 h-8 text-secondary mb-4" />
                <h3 className="text-lg font-bold mb-3">October - April (Wet Season)</h3>
                <p className="text-muted-foreground text-sm mb-3">Lush green landscapes, baby animals, and spectacular bird watching opportunities.</p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Green season beauty</li>
                  <li>• Migratory birds arrive</li>
                  <li>• Baby animals born</li>
                  <li>• Fewer tourists</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <Clock className="w-8 h-8 text-accent mb-4" />
                <h3 className="text-lg font-bold mb-3">Flood Season (June - August)</h3>
                <p className="text-muted-foreground text-sm mb-3">Unique time when seasonal floods reach the Delta, creating exceptional mokoro experiences.</p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Peak water levels</li>
                  <li>• Best mokoro conditions</li>
                  <li>• Unique water-based wildlife</li>
                  <li>• Incredible scenery</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Practical Information */}
      <section className="py-20 bg-background" data-testid="okavango-practical">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Practical Information</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Essential tips for making the most of your Okavango Delta safari experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-6">
              <CardContent className="p-0">
                <h3 className="text-lg font-bold mb-4">What to Bring</h3>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Waterproof bags for cameras</li>
                  <li>• Binoculars for wildlife viewing</li>
                  <li>• Sun protection (hat, sunscreen)</li>
                  <li>• Insect repellent</li>
                  <li>• Comfortable walking shoes</li>
                  <li>• Light rain jacket</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <h3 className="text-lg font-bold mb-4">Photography Tips</h3>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Early morning best for lighting</li>
                  <li>• Waterproof camera protection</li>
                  <li>• Wide-angle lens for landscapes</li>
                  <li>• Telephoto for wildlife</li>
                  <li>• Extra batteries (no charging)</li>
                  <li>• Memory cards for videos</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <h3 className="text-lg font-bold mb-4">Health & Safety</h3>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Malaria prophylaxis recommended</li>
                  <li>• Yellow fever certificate required</li>
                  <li>• EMT-led medical support included</li>
                  <li>• Emergency evacuation available</li>
                  <li>• Swimming not recommended</li>
                  <li>• Respect wildlife distances</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 safari-gradient text-white" data-testid="okavango-cta">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold font-serif mb-6">Experience the Okavango Delta</h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto opacity-90">
            Discover the magic of Africa's most pristine wilderness. Let us create an unforgettable Okavango Delta safari experience just for you.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={openEnquiryModal}
              className="bg-white hover:bg-gray-100 text-primary px-8 py-4 text-lg font-semibold"
              data-testid="okavango-enquire"
            >
              Plan Okavango Safari
            </Button>
            <a 
              href={whatsappUrl}
              className="border-2 border-white hover:bg-white hover:text-primary text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center space-x-3"
              target="_blank" 
              rel="noopener noreferrer"
              data-testid="okavango-whatsapp"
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
