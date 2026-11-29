import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/lib/seo";
import { destinations } from "@/data/content";
import { ArrowLeft, MapPin, Calendar, Eye, Camera, Clock, Globe, Landmark, PawPrint, Mountain, Users, Palette, Star, Bike, Sparkles } from "lucide-react";

export default function MakgadikgadiPans() {
  const destination = destinations.find(d => d.id === "makgadikgadi");
  
  const openEnquiryModal = () => {
    const event = new CustomEvent('openEnquiryModal');
    window.dispatchEvent(event);
  };

  if (!destination) return null;

  const whatsappUrl = "https://wa.me/26776724642?text=Hi%20Jungle%20Journeys,%20I'd%20like%20to%20enquire%20about%20Makgadikgadi%20Pans%20safaris.";

  return (
    <>
      <SEO 
        title="Makgadikgadi Pans Safaris | Jungle Journeys Mobile Safaris"
        description="Makgadikgadi Pans - Ancient salt pans with unique desert landscapes and seasonal zebra migration. EMT-led safaris from Maun, Botswana."
        keywords="Makgadikgadi Pans safari, salt pan safari, zebra migration, desert safari, unique landscapes Botswana"
      />

      {/* Hero Section */}
      <section className="relative py-32 pt-24 overflow-hidden" data-testid="makgadikgadi-hero">
        <div className="absolute inset-0 z-0">
          <img 
            src={destination.image}
            alt="Vast Makgadikgadi salt pans with dramatic desert landscape"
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
            <h1 className="text-4xl lg:text-6xl font-bold font-serif mb-6" data-testid="makgadikgadi-title">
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
                <span>World's Largest Salt Pans</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Destination Overview */}
      <section className="py-20 bg-background" data-testid="makgadikgadi-overview">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Ancient Super-Lake Legacy</h2>
              <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">
                <p>
                  The Makgadikgadi Pans are among the largest salt pans in the world, remnants of an ancient super-lake that once covered much of northern Botswana. This otherworldly landscape transforms dramatically with the seasons, offering visitors two completely different but equally spectacular experiences.
                </p>
                <p>
                  During the dry season, the pans appear as vast expanses of white salt crust stretching to the horizon, creating an almost lunar landscape. With the arrival of the rains, the pans fill with water and transform into grasslands that attract one of Africa's largest zebra and wildebeest migrations.
                </p>
                <p>
                  The area is also rich in archaeological significance, with evidence of early human habitation and important connections to the San people who have called this region home for thousands of years.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <img 
                src="/images/giraffe.jpg"
                alt="Giraffe standing in dry Botswana bushland"
                className="rounded-lg object-cover h-48"
              />
              <img 
                src="/images/impalas-waterhole.jpg"
                alt="Impalas gathering beside a waterhole in open grassland"
                className="rounded-lg object-cover h-48 mt-8"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Highlights */}
      <section className="py-20 bg-muted" data-testid="makgadikgadi-highlights">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Makgadikgadi Highlights</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Experience one of Africa's most unique and dramatic landscapes with seasonal transformations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {destination.highlights.map((highlight, index) => (
              <Card key={index} className="text-center p-6" data-testid={`highlight-${index}`}>
                <CardContent className="p-0">
                  <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                    {index === 0 ? <Globe className="w-8 h-8 text-primary" /> : index === 1 ? <Landmark className="w-8 h-8 text-primary" /> : index === 2 ? <PawPrint className="w-8 h-8 text-primary" /> :
                     index === 3 ? <Mountain className="w-8 h-8 text-primary" /> : index === 4 ? <PawPrint className="w-8 h-8 text-primary" /> : <Users className="w-8 h-8 text-primary" />}
                  </div>
                  <h3 className="text-lg font-bold mb-3">{highlight}</h3>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Wildlife & Activities */}
      <section className="py-20 bg-background" data-testid="makgadikgadi-wildlife">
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
      <section className="py-20 bg-muted" data-testid="makgadikgadi-seasons">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Seasonal Transformations</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The Makgadikgadi Pans offer dramatically different experiences depending on the season of your visit.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8">
              <CardContent className="p-0">
                <Clock className="w-8 h-8 text-primary mb-4" />
                <h3 className="text-xl font-bold mb-4">Wet Season (November - April)</h3>
                <p className="text-muted-foreground mb-4">
                  The great migration arrives! Massive herds of zebra and wildebeest transform the flooded pans into a wildlife spectacle.
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Zebra and wildebeest migration</li>
                  <li>• Flamingo flocks on salt water</li>
                  <li>• Lush green grasslands</li>
                  <li>• Dramatic thunderstorms</li>
                  <li>• Excellent bird watching</li>
                  <li>• Predator activity increases</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-8">
              <CardContent className="p-0">
                <Clock className="w-8 h-8 text-secondary mb-4" />
                <h3 className="text-xl font-bold mb-4">Dry Season (May - October)</h3>
                <p className="text-muted-foreground mb-4">
                  The pans reveal their true character as vast salt deserts with incredible night skies and unique desert wildlife.
                </p>
                <ul className="text-sm text-muted-foreground space-y-2">
                  <li>• Endless white salt surfaces</li>
                  <li>• World-class stargazing</li>
                  <li>• Meerkat colony visits</li>
                  <li>• Unique desert adaptations</li>
                  <li>• Archaeological site visits</li>
                  <li>• Comfortable temperatures</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* The Great Migration */}
      <section className="py-20 bg-background" data-testid="makgadikgadi-migration">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">The Great Migration</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Witness one of Africa's most spectacular wildlife migrations as hundreds of thousands of zebra and wildebeest arrive.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="p-8">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h3 className="text-xl font-bold mb-4">Africa's Second Largest Migration</h3>
                    <p className="text-muted-foreground mb-4">
                      Every year, around 30,000 zebra and 6,000 wildebeest make the journey from the Okavango Delta to the Makgadikgadi Pans, following ancient migration routes in search of mineral-rich grasses.
                    </p>
                    <ul className="text-sm text-muted-foreground space-y-2">
                      <li>• Peak numbers: January - March</li>
                      <li>• Massive river crossings</li>
                      <li>• Predator-prey interactions</li>
                      <li>• Birth season for many species</li>
                      <li>• Spectacular aerial views available</li>
                    </ul>
                  </div>
                  <div className="text-center">
                    <div className="text-4xl font-bold text-primary mb-2">36,000+</div>
                    <div className="text-lg font-medium text-muted-foreground mb-4">Migrating Animals</div>
                    <PawPrint className="w-8 h-8 mx-auto text-primary" />
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Cultural Heritage */}
      <section className="py-20 bg-muted" data-testid="makgadikgadi-culture">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Archaeological Significance</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The Makgadikgadi Pans region holds important clues about early human history and San cultural heritage.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-6">
              <CardContent className="p-0">
                <Landmark className="w-9 h-9 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-3">Ancient Sites</h3>
                <p className="text-muted-foreground text-sm">Archaeological evidence of early human habitation dating back thousands of years.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <Users className="w-9 h-9 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-3">San Heritage</h3>
                <p className="text-muted-foreground text-sm">Learn about the traditional knowledge and survival skills of the San people.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <Palette className="w-9 h-9 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-3">Rock Art</h3>
                <p className="text-muted-foreground text-sm">Ancient rock paintings and engravings tell stories of early human life.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Unique Experiences */}
      <section className="py-20 bg-background" data-testid="makgadikgadi-experiences">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Unique Makgadikgadi Experiences</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Activities and experiences you can't find anywhere else in Botswana.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center p-6">
              <CardContent className="p-0">
                <Star className="w-9 h-9 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-3">Stargazing</h3>
                <p className="text-muted-foreground text-sm">Some of the world's darkest skies offer incredible astronomical viewing.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <Bike className="w-9 h-9 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-3">Quad Biking</h3>
                <p className="text-muted-foreground text-sm">Explore the salt pans on quad bikes for a thrilling desert adventure.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <PawPrint className="w-9 h-9 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-3">Meerkat Encounters</h3>
                <p className="text-muted-foreground text-sm">Visit habituated meerkat colonies for close-up behavioral observations.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <Sparkles className="w-9 h-9 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-3">Salt Harvesting</h3>
                <p className="text-muted-foreground text-sm">Learn about traditional salt harvesting methods still used today.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 safari-gradient text-white" data-testid="makgadikgadi-cta">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold font-serif mb-6">Experience Makgadikgadi Pans</h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto opacity-90">
            Discover one of Africa's most unique landscapes and witness the spectacular seasonal migration that transforms the ancient salt pans.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={openEnquiryModal}
              className="bg-white hover:bg-gray-100 text-primary px-8 py-4 text-lg font-semibold"
              data-testid="makgadikgadi-enquire"
            >
              Plan Makgadikgadi Safari
            </Button>
            <a 
              href={whatsappUrl}
              className="border-2 border-white hover:bg-white hover:text-primary text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center space-x-3"
              target="_blank" 
              rel="noopener noreferrer"
              data-testid="makgadikgadi-whatsapp"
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
