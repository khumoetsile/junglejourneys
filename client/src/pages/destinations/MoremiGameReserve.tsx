import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/lib/seo";
import { destinations } from "@/data/content";
import { ArrowLeft, MapPin, Calendar, Eye, Camera, Clock, PawPrint, Globe, Palmtree, TreeDeciduous, Landmark } from "lucide-react";

export default function MoremiGameReserve() {
  const destination = destinations.find(d => d.id === "moremi");
  
  const openEnquiryModal = () => {
    const event = new CustomEvent('openEnquiryModal');
    window.dispatchEvent(event);
  };

  if (!destination) return null;

  const whatsappUrl = "https://wa.me/26776724642?text=Hi%20Jungle%20Journeys,%20I'd%20like%20to%20enquire%20about%20Moremi%20Game%20Reserve%20safaris.";

  return (
    <>
      <SEO 
        title="Moremi Game Reserve Safaris | Jungle Journeys Mobile Safaris"
        description="Moremi Game Reserve - The predator capital of Botswana with diverse ecosystems and big cat sightings. EMT-led safaris from Maun, Botswana."
        keywords="Moremi Game Reserve safari, predator safari, big cats Botswana, lion safari, leopard safari, wildlife reserve"
      />

      {/* Hero Section */}
      <section className="relative py-32 pt-24 overflow-hidden" data-testid="moremi-hero">
        <div className="absolute inset-0 z-0">
          <img 
            src={destination.image}
            alt="Pride of lions in Moremi Game Reserve grasslands"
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
            <h1 className="text-4xl lg:text-6xl font-bold font-serif mb-6" data-testid="moremi-title">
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
                <span>Predator Capital</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Destination Overview */}
      <section className="py-20 bg-background" data-testid="moremi-overview">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">The Predator Capital</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
                <p>
                  Moremi Game Reserve is considered the predator capital of Botswana, offering some of the best big cat viewing in Africa. This diverse reserve combines permanent water with seasonal floodplains, creating the perfect habitat for a remarkable variety of wildlife.
                </p>
                <p>
                  The reserve encompasses the eastern portion of the Okavango Delta, including Chief's Island, the largest island in the Delta. This unique positioning creates a mosaic of wetlands, grasslands, and woodlands that support an incredible diversity of species.
                </p>
                <p>
                  What sets Moremi apart is its exceptional predator density. The abundance of prey species attracts large populations of lions, leopards, cheetahs, and African wild dogs, making it one of Africa's premier destinations for predator enthusiasts and photographers.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="/images/lion-cubs.jpg"
                alt="Young lion cubs resting together in dappled shade"
                className="rounded-lg object-cover h-48"
              />
              <img 
                src="/images/cheetah-family.jpg"
                alt="Cheetah and cub resting together in grassland"
                className="rounded-lg object-cover h-48 mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 bg-muted" data-testid="moremi-highlights">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Moremi Highlights</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Discover what makes Moremi Game Reserve Africa's premier predator viewing destination.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destination.highlights.map((highlight, index) => (
              <Card key={index} className="text-center p-6" data-testid={`highlight-${index}`}>
                <CardContent className="p-0">
                  <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                    {index === 0 ? <PawPrint className="w-8 h-8 text-primary" /> : index === 1 ? <Eye className="w-8 h-8 text-primary" /> : index === 2 ? <Globe className="w-8 h-8 text-primary" /> :
                     index === 3 ? <Palmtree className="w-8 h-8 text-primary" /> : index === 4 ? <TreeDeciduous className="w-8 h-8 text-primary" /> : <Landmark className="w-8 h-8 text-primary" />}
                  </div>
                  <h3 className="text-lg font-bold mb-3">{highlight}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Wildlife & Activities */}
      <section className="py-20 bg-background" data-testid="moremi-wildlife">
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

      {/* Big Five Spotlight */}
      <section className="py-20 bg-muted" data-testid="moremi-predators">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Predator Paradise</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Moremi's diverse habitats support an exceptional concentration of Africa's most iconic predators.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center p-6">
              <CardContent className="p-0">
                <PawPrint className="w-10 h-10 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-3">Lions</h3>
                <p className="text-sm text-muted-foreground">Large prides roam the grasslands and woodlands, often seen during daylight hours.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <PawPrint className="w-10 h-10 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-3">Leopards</h3>
                <p className="text-sm text-muted-foreground">Excellent leopard sightings, especially in the riverine forests and woodland areas.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <PawPrint className="w-10 h-10 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-3">Wild Dogs</h3>
                <p className="text-sm text-muted-foreground">Moremi hosts one of Botswana's most successful wild dog populations.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <PawPrint className="w-10 h-10 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-3">Cheetahs</h3>
                <p className="text-sm text-muted-foreground">Open grasslands provide perfect hunting grounds for these speed specialists.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Chief's Island */}
      <section className="py-20 bg-background" data-testid="moremi-chiefs-island">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Chief's Island</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The crown jewel of Moremi Game Reserve and the largest island in the Okavango Delta.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="p-8">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h3 className="text-xl font-bold mb-4">Wildlife Sanctuary</h3>
                    <p className="text-muted-foreground mb-4">
                      Chief's Island serves as a natural wildlife sanctuary, with year-round water ensuring abundant game. The island's isolation has created unique ecosystems and exceptional wildlife concentrations.
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>• Permanent water sources</li>
                      <li>• Isolated predator populations</li>
                      <li>• Diverse vegetation zones</li>
                      <li>• Exceptional photography opportunities</li>
                      <li>• Traditional mokoro access</li>
                    </ul>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary mb-2">70km</div>
                    <div className="text-lg font-medium text-muted-foreground mb-4">Length of Island</div>
                    <Palmtree className="w-8 h-8 mx-auto text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Best Viewing Times */}
      <section className="py-20 bg-muted" data-testid="moremi-timing">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Optimal Viewing Times</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              While Moremi offers excellent wildlife viewing year-round, certain times provide optimal predator viewing opportunities.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6">
              <CardContent className="p-0">
                <Clock className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-lg font-bold mb-3">Dry Season (May - September)</h3>
                <p className="text-muted-foreground text-sm mb-3">Peak predator viewing as game concentrates around water sources.</p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Excellent predator sightings</li>
                  <li>• Easy game spotting</li>
                  <li>• Comfortable temperatures</li>
                  <li>• Clear photography conditions</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <Clock className="w-8 h-8 text-secondary mb-4" />
                <h3 className="text-lg font-bold mb-3">Green Season (November - April)</h3>
                <p className="text-muted-foreground text-sm mb-3">Lush landscapes and newborn animals create spectacular photography opportunities.</p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Baby animals present</li>
                  <li>• Dramatic storm lighting</li>
                  <li>• Fewer tourists</li>
                  <li>• Migratory birds arrive</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <Clock className="w-8 h-8 text-accent mb-4" />
                <h3 className="text-lg font-bold mb-3">Shoulder Seasons (April & October)</h3>
                <p className="text-muted-foreground text-sm mb-3">Perfect balance of good weather and excellent wildlife viewing.</p>
                <ul className="text-xs text-muted-foreground space-y-1">
                  <li>• Balanced conditions</li>
                  <li>• Moderate temperatures</li>
                  <li>• Active wildlife</li>
                  <li>• Great value timing</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 safari-gradient text-white" data-testid="moremi-cta">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold font-serif mb-6">Experience Moremi Game Reserve</h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto opacity-90">
            Discover Africa's predator capital and witness some of the continent's most spectacular big cat encounters in their natural habitat.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={openEnquiryModal}
              className="bg-white hover:bg-gray-100 text-primary px-8 py-4 text-lg font-semibold"
              data-testid="moremi-enquire"
            >
              Plan Moremi Safari
            </Button>
            <a 
              href={whatsappUrl}
              className="border-2 border-white hover:bg-white hover:text-primary text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center space-x-3"
              target="_blank" 
              rel="noopener noreferrer"
              data-testid="moremi-whatsapp"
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
