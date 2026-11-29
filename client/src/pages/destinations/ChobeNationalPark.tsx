import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/lib/seo";
import { destinations } from "@/data/content";
import { ArrowLeft, MapPin, Calendar, Eye, Camera, Clock, PawPrint, Ship, Sunset, Trees, Waves, Bird } from "lucide-react";

export default function ChobeNationalPark() {
  const destination = destinations.find(d => d.id === "chobe");
  
  const openEnquiryModal = () => {
    const event = new CustomEvent('openEnquiryModal');
    window.dispatchEvent(event);
  };

  if (!destination) return null;

  const whatsappUrl = "https://wa.me/26776724642?text=Hi%20Jungle%20Journeys,%20I'd%20like%20to%20enquire%20about%20Chobe%20National%20Park%20safaris.";

  return (
    <>
      <SEO 
        title="Chobe National Park Safaris | Jungle Journeys Mobile Safaris"
        description="Chobe National Park - Africa's largest elephant population, river cruises, and spectacular sunsets. EMT-led safaris from Maun, Botswana."
        keywords="Chobe National Park safari, elephant safari, Chobe River cruise, Botswana elephants, wildlife safari"
      />

      {/* Hero Section */}
      <section className="relative py-32 pt-24 overflow-hidden" data-testid="chobe-hero">
        <div className="absolute inset-0 z-0">
          <img 
            src={destination.image}
            alt="Large elephant herd at Chobe River with safari vehicles"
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
            <h1 className="text-4xl lg:text-6xl font-bold font-serif mb-6" data-testid="chobe-title">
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
                <span>50,000+ Elephants</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Destination Overview */}
      <section className="py-20 bg-background" data-testid="chobe-overview">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Africa's Elephant Capital</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
                <p>
                  Chobe National Park is renowned for having the largest concentration of elephants in Africa, with over 50,000 elephants calling this area home. The Chobe River provides a year-round water source, creating one of the most reliable wildlife viewing experiences on the continent.
                </p>
                <p>
                  The park encompasses four distinct ecosystems: the Chobe Riverfront, the Savuti region, the Linyanti area, and the hot dry interior. Each area offers unique wildlife experiences, from massive elephant herds to exceptional predator viewing.
                </p>
                <p>
                  What makes Chobe truly special is the combination of land and water-based game viewing. Cruise the Chobe River at sunset for unforgettable wildlife encounters, then explore the interior for big cats and diverse antelope species.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="/images/elephant-encounter.jpg"
                alt="Safari guest watching elephants in a Botswana floodplain"
                className="rounded-lg object-cover h-48"
              />
              <img 
                src="/images/hippo-sunset.jpg"
                alt="Hippopotamus moving through calm water at sunset"
                className="rounded-lg object-cover h-48 mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 bg-muted" data-testid="chobe-highlights">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Chobe Highlights</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover what makes Chobe National Park one of Africa's premier elephant viewing destinations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destination.highlights.map((highlight, index) => (
              <Card key={index} className="text-center p-6" data-testid={`highlight-${index}`}>
                <CardContent className="p-0">
                  <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                    {index === 0 ? <PawPrint className="w-8 h-8 text-primary" /> : index === 1 ? <Ship className="w-8 h-8 text-primary" /> : index === 2 ? <Sunset className="w-8 h-8 text-primary" /> :
                     index === 3 ? <Trees className="w-8 h-8 text-primary" /> : index === 4 ? <PawPrint className="w-8 h-8 text-primary" /> : <Calendar className="w-8 h-8 text-primary" />}
                  </div>
                  <h3 className="text-lg font-bold mb-3">{highlight}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Wildlife & Activities */}
      <section className="py-20 bg-background" data-testid="chobe-wildlife">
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

      {/* Seasonal Experiences */}
      <section className="py-20 bg-muted" data-testid="chobe-seasons">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Seasonal Experiences</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Chobe offers exceptional wildlife viewing year-round, with each season providing unique opportunities.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8">
              <CardContent className="p-0">
                <Clock className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-4">Dry Season (April - October)</h3>
                <p className="text-muted-foreground mb-4">
                  Peak wildlife viewing as animals concentrate around the Chobe River. Spectacular elephant gatherings and excellent predator sightings.
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Massive elephant congregations</li>
                  <li>• Excellent photography conditions</li>
                  <li>• Comfortable temperatures</li>
                  <li>• Easy wildlife spotting</li>
                  <li>• Perfect for river cruises</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8">
              <CardContent className="p-0">
                <Clock className="w-8 h-8 text-secondary mb-4" />
                <h3 className="text-xl font-bold mb-4">Wet Season (November - March)</h3>
                <p className="text-muted-foreground mb-4">
                  Lush green landscapes and baby animals. Wildlife disperses across the park, creating more intimate viewing experiences.
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Baby elephants and other young animals</li>
                  <li>• Spectacular thunderstorms</li>
                  <li>• Migratory birds arrive</li>
                  <li>• Lush green scenery</li>
                  <li>• Fewer crowds</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Chobe River Experience */}
      <section className="py-20 bg-background" data-testid="chobe-river">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">The Chobe River Experience</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              No visit to Chobe is complete without experiencing the magic of a sunset river cruise.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-6">
              <CardContent className="p-0">
                <Waves className="w-9 h-9 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-3">Water-Based Game Viewing</h3>
                <p className="text-muted-foreground text-sm">Get closer to elephants, hippos, and crocodiles than possible on land, offering unique photographic opportunities.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <Sunset className="w-9 h-9 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-3">Spectacular Sunsets</h3>
                <p className="text-muted-foreground text-sm">The Chobe River provides the perfect backdrop for unforgettable African sunsets with silhouetted wildlife.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <Bird className="w-9 h-9 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-3">Incredible Birdlife</h3>
                <p className="text-muted-foreground text-sm">Over 450 bird species call the Chobe area home, making it a paradise for birding enthusiasts.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Conservation Success */}
      <section className="py-20 bg-muted" data-testid="chobe-conservation">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Conservation Success Story</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Chobe National Park represents one of Africa's greatest conservation success stories.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="p-8">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h3 className="text-xl font-bold mb-4">Growing Elephant Population</h3>
                    <p className="text-muted-foreground mb-4">
                      From fewer than 15,000 elephants in the 1990s to over 50,000 today, Chobe demonstrates how effective conservation can restore wildlife populations.
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>• Strict anti-poaching measures</li>
                      <li>• Community involvement in conservation</li>
                      <li>• Sustainable tourism practices</li>
                      <li>• International support and funding</li>
                    </ul>
                  </div>
                  <div className="text-center">
                    <div className="text-5xl font-bold text-primary mb-2">50,000+</div>
                    <div className="text-lg font-medium text-muted-foreground">Elephants Protected</div>
                    <PawPrint className="w-8 h-8 mt-4 mx-auto text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 safari-gradient text-white" data-testid="chobe-cta">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold font-serif mb-6">Experience Chobe National Park</h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto opacity-90">
            Witness Africa's largest elephant population in their natural habitat. Create unforgettable memories on the Chobe River and beyond.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={openEnquiryModal}
              className="bg-white hover:bg-gray-100 text-primary px-8 py-4 text-lg font-semibold"
              data-testid="chobe-enquire"
            >
              Plan Chobe Safari
            </Button>
            <a 
              href={whatsappUrl}
              className="border-2 border-white hover:bg-white hover:text-primary text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center space-x-3"
              target="_blank" 
              rel="noopener noreferrer"
              data-testid="chobe-whatsapp"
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
