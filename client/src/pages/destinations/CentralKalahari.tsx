import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/lib/seo";
import { destinations } from "@/data/content";
import { ArrowLeft, MapPin, Calendar, Eye, Camera, Clock, Globe, Mountain, PawPrint, Users, Sunrise } from "lucide-react";

export default function CentralKalahari() {
  const destination = destinations.find(d => d.id === "central-kalahari");
  
  const openEnquiryModal = () => {
    const event = new CustomEvent('openEnquiryModal');
    window.dispatchEvent(event);
  };

  if (!destination) return null;

  const whatsappUrl = "https://wa.me/26776724642?text=Hi%20Jungle%20Journeys,%20I'd%20like%20to%20enquire%20about%20Central%20Kalahari%20Game%20Reserve%20safaris.";

  return (
    <>
      <SEO 
        title="Central Kalahari Game Reserve Safaris | Jungle Journeys Mobile Safaris"
        description="Central Kalahari Game Reserve - Remote wilderness area with unique desert-adapted wildlife and vast open landscapes. EMT-led safaris from Maun."
        keywords="Central Kalahari safari, desert wildlife, San people culture, remote wilderness, Kalahari Desert safari"
      />

      {/* Hero Section */}
      <section className="relative py-32 pt-24 overflow-hidden" data-testid="central-kalahari-hero">
        <div className="absolute inset-0 z-0">
          <img 
            src={destination.image}
            alt="Vast landscapes of Central Kalahari Game Reserve with desert-adapted wildlife"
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
            <h1 className="text-4xl lg:text-6xl font-bold font-serif mb-6" data-testid="central-kalahari-title">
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
                <span>Africa's Largest Game Reserve</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Destination Overview */}
      <section className="py-20 bg-background" data-testid="central-kalahari-overview">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Africa's Last Frontier</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
                <p>
                  The Central Kalahari Game Reserve is one of Africa's largest protected areas, covering over 52,000 square kilometers of pristine desert wilderness. This remote region offers a true frontier experience, far from the crowds and infrastructure of more accessible parks.
                </p>
                <p>
                  The reserve is home to unique desert-adapted wildlife that has evolved to survive in this harsh but beautiful environment. Lions with distinctive black manes, cheetahs built for speed across open plains, and the elusive brown hyena all call this vast landscape home.
                </p>
                <p>
                  The Central Kalahari is also deeply significant to the San people, who have lived in harmony with this desert for thousands of years. Their traditional knowledge and survival skills offer visitors unique insights into one of humanity's oldest relationships with the natural world.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="/images/cheetah-family.jpg"
                alt="Cheetah and cub resting in open Kalahari grassland"
                className="rounded-lg object-cover h-48"
              />
              <img 
                src="/images/lion-cubs.jpg"
                alt="Young lion cubs resting with their pride"
                className="rounded-lg object-cover h-48 mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 bg-muted" data-testid="central-kalahari-highlights">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Kalahari Highlights</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Experience the raw beauty and cultural significance of Africa's largest game reserve.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destination.highlights.map((highlight, index) => (
              <Card key={index} className="text-center p-6" data-testid={`highlight-${index}`}>
                <CardContent className="p-0">
                  <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                    {index === 0 ? <Globe className="w-8 h-8 text-primary" /> : index === 1 ? <Mountain className="w-8 h-8 text-primary" /> : index === 2 ? <PawPrint className="w-8 h-8 text-primary" /> :
                     index === 3 ? <Users className="w-8 h-8 text-primary" /> : index === 4 ? <Sunrise className="w-8 h-8 text-primary" /> : <Camera className="w-8 h-8 text-primary" />}
                  </div>
                  <h3 className="text-lg font-bold mb-3">{highlight}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Wildlife & Activities */}
      <section className="py-20 bg-background" data-testid="central-kalahari-wildlife">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold font-serif text-foreground mb-8">Desert Wildlife</h2>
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

      {/* Desert Adaptations */}
      <section className="py-20 bg-muted" data-testid="central-kalahari-adaptations">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Desert Adaptations</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover how wildlife has adapted to survive in one of Africa's harshest environments.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center p-6">
              <CardContent className="p-0">
                <PawPrint className="w-10 h-10 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-3">Black-Maned Lions</h3>
                <p className="text-sm text-muted-foreground">Distinctive black manes developed as adaptation to the desert environment.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <PawPrint className="w-10 h-10 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-3">Desert Cheetahs</h3>
                <p className="text-sm text-muted-foreground">Built for speed across open plains with enhanced water conservation abilities.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <PawPrint className="w-10 h-10 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-3">Brown Hyenas</h3>
                <p className="text-sm text-muted-foreground">Highly adapted scavengers that can survive without water for extended periods.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <PawPrint className="w-10 h-10 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-3">Gemsbok</h3>
                <p className="text-sm text-muted-foreground">Perfectly adapted antelopes that can survive without drinking water.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* San Culture */}
      <section className="py-20 bg-background" data-testid="central-kalahari-san-culture">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">San Cultural Heritage</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Learn from the world's oldest continuous culture and their intimate relationship with the Kalahari Desert.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="p-8">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h3 className="text-xl font-bold mb-4">Ancient Wisdom</h3>
                    <p className="text-muted-foreground mb-4">
                      The San people have lived in the Kalahari for over 20,000 years, developing sophisticated knowledge of desert survival, animal behavior, and plant medicine that continues to this day.
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>• Traditional tracking techniques</li>
                      <li>• Plant medicine knowledge</li>
                      <li>• Water location skills</li>
                      <li>• Sustainable hunting practices</li>
                      <li>• Oral storytelling traditions</li>
                    </ul>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">20,000+</div>
                    <div className="text-lg font-medium text-muted-foreground mb-4">Years of Heritage</div>
                    <Users className="w-8 h-8 mx-auto text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Best Time to Visit */}
      <section className="py-20 bg-muted" data-testid="central-kalahari-timing">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">When to Visit</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The Central Kalahari's harsh climate requires careful timing for the best experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8">
              <CardContent className="p-0">
                <Clock className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-4">Green Season (November - April)</h3>
                <p className="text-muted-foreground mb-4">
                  After good rains, the desert transforms into grasslands attracting wildlife and making game viewing spectacular.
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Wildlife concentrations</li>
                  <li>• Lush desert blooms</li>
                  <li>• Migratory species arrive</li>
                  <li>• Cooler temperatures</li>
                  <li>• Best photography conditions</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8">
              <CardContent className="p-0">
                <Clock className="w-8 h-8 text-secondary mb-4" />
                <h3 className="text-xl font-bold mb-4">Dry Season (May - October)</h3>
                <p className="text-muted-foreground mb-4">
                  Harsh conditions but true desert experience with resident wildlife and excellent stargazing opportunities.
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• True wilderness experience</li>
                  <li>• Excellent stargazing</li>
                  <li>• Desert-adapted species</li>
                  <li>• Cultural experiences available</li>
                  <li>• Fewer visitors</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 safari-gradient text-white" data-testid="central-kalahari-cta">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold font-serif mb-6">Explore Central Kalahari Game Reserve</h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto opacity-90">
            Experience Africa's last true wilderness and connect with ancient cultures in one of the continent's most remote and spectacular destinations.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={openEnquiryModal}
              className="bg-white hover:bg-gray-100 text-primary px-8 py-4 text-lg font-semibold"
              data-testid="central-kalahari-enquire"
            >
              Plan Kalahari Safari
            </Button>
            <a 
              href={whatsappUrl}
              className="border-2 border-white hover:bg-white hover:text-primary text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center space-x-3"
              target="_blank" 
              rel="noopener noreferrer"
              data-testid="central-kalahari-whatsapp"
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
