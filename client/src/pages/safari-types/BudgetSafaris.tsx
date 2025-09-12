import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/lib/seo";
import { safariTypes } from "@/data/content";
import { Check, ArrowLeft, Calendar, Users, MapPin } from "lucide-react";

export default function BudgetSafaris() {
  const budgetSafari = safariTypes.find(s => s.id === "budget");
  
  const openEnquiryModal = () => {
    const event = new CustomEvent('openEnquiryModal');
    window.dispatchEvent(event);
  };

  if (!budgetSafari) return null;

  const whatsappUrl = "https://wa.me/26776986450?text=Hi%20Jungle%20Journeys,%20I'd%20like%20to%20enquire%20about%20budget%20mobile%20safaris.";

  return (
    <>
      <SEO 
        title="Budget Mobile Safaris | Jungle Journeys Mobile Safaris"
        description="Affordable mobile safari adventures in Botswana with dome tents, shared facilities, professional guides, and authentic bush experiences. EMT-led for safety."
        keywords="budget safari Botswana, affordable mobile safari, dome tent safari, shared facilities safari, budget wildlife viewing"
      />

      {/* Hero Section */}
      <section className="relative py-32 pt-24 overflow-hidden" data-testid="budget-safari-hero">
        <div className="absolute inset-0 z-0">
          <img 
            src={budgetSafari.image}
            alt="Budget mobile safari camp with dome tents in Botswana wilderness"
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
            <h1 className="text-4xl lg:text-6xl font-bold font-serif mb-6" data-testid="budget-safari-title">
              {budgetSafari.title}
            </h1>
            <p className="text-xl lg:text-2xl opacity-90 leading-relaxed">
              {budgetSafari.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <div className="flex items-center space-x-2 glass-morphism rounded-full px-4 py-2">
                <span className="text-2xl font-bold">{budgetSafari.pricing}</span>
              </div>
              <div className="flex items-center space-x-2 glass-morphism rounded-full px-4 py-2">
                <Users className="w-4 h-4" />
                <span>Max 8 people</span>
              </div>
              <div className="flex items-center space-x-2 glass-morphism rounded-full px-4 py-2">
                <Calendar className="w-4 h-4" />
                <span>Year-round availability</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features & Inclusions */}
      <section className="py-20 bg-background" data-testid="budget-safari-features">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold font-serif text-foreground mb-8">What's Included</h2>
              <div className="grid gap-4">
                {budgetSafari.features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-3" data-testid={`feature-${index}`}>
                    <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                    <span className="text-muted-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div>
              <h2 className="text-3xl font-bold font-serif text-foreground mb-8">Perfect For</h2>
              <div className="space-y-4">
                <Card className="p-4">
                  <CardContent className="p-0">
                    <h3 className="font-semibold mb-2">First-Time Safari Visitors</h3>
                    <p className="text-sm text-muted-foreground">Experience authentic African wildlife without the luxury price tag.</p>
                  </CardContent>
                </Card>
                <Card className="p-4">
                  <CardContent className="p-0">
                    <h3 className="font-semibold mb-2">Budget-Conscious Travelers</h3>
                    <p className="text-sm text-muted-foreground">Get exceptional value while experiencing professional guiding and safety.</p>
                  </CardContent>
                </Card>
                <Card className="p-4">
                  <CardContent className="p-0">
                    <h3 className="font-semibold mb-2">Adventure Seekers</h3>
                    <p className="text-sm text-muted-foreground">Enjoy authentic bush camping with all essential comforts provided.</p>
                  </CardContent>
                </Card>
                <Card className="p-4">
                  <CardContent className="p-0">
                    <h3 className="font-semibold mb-2">Young Travelers</h3>
                    <p className="text-sm text-muted-foreground">Meet like-minded adventurers while exploring Botswana's wilderness.</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Accommodation Details */}
      <section className="py-20 bg-muted" data-testid="accommodation-details">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Accommodation & Facilities</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comfortable and authentic bush accommodation designed for the ultimate safari experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-3xl">🏕️</span>
                </div>
                <h3 className="text-xl font-bold mb-3">Dome Tents</h3>
                <p className="text-muted-foreground">Spacious, weather-resistant dome tents with comfortable bedding and camping furniture.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-16 h-16 mx-auto mb-4 bg-secondary/10 rounded-full flex items-center justify-center">
                  <span className="text-3xl">🚿</span>
                </div>
                <h3 className="text-xl font-bold mb-3">Shared Ablutions</h3>
                <p className="text-muted-foreground">Clean, well-maintained toilet and shower facilities shared among the group.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-16 h-16 mx-auto mb-4 bg-accent/20 rounded-full flex items-center justify-center">
                  <span className="text-3xl">🍽️</span>
                </div>
                <h3 className="text-xl font-bold mb-3">Bush Cuisine</h3>
                <p className="text-muted-foreground">Hearty, nutritious meals prepared by experienced bush chefs using fresh local ingredients.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-3xl">🔥</span>
                </div>
                <h3 className="text-xl font-bold mb-3">Campfire Area</h3>
                <p className="text-muted-foreground">Central campfire for evening gatherings, stories, and stargazing experiences.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-16 h-16 mx-auto mb-4 bg-secondary/10 rounded-full flex items-center justify-center">
                  <span className="text-3xl">🚗</span>
                </div>
                <h3 className="text-xl font-bold mb-3">Safari Vehicles</h3>
                <p className="text-muted-foreground">Well-maintained 4x4 vehicles with pop-up roofs for optimal game viewing.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <div className="w-16 h-16 mx-auto mb-4 bg-accent/20 rounded-full flex items-center justify-center">
                  <span className="text-3xl">⚡</span>
                </div>
                <h3 className="text-xl font-bold mb-3">Solar Power</h3>
                <p className="text-muted-foreground">Environmentally friendly solar charging stations for cameras and devices.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Sample Destinations */}
      <section className="py-20 bg-background" data-testid="sample-destinations">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Popular Budget Safari Destinations</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our budget safaris visit Botswana's most rewarding wildlife areas while keeping costs manageable.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
                alt="Moremi Game Reserve wildlife viewing"
                className="w-full h-48 object-cover"
              />
              <CardContent className="p-6">
                <div className="flex items-center mb-2">
                  <MapPin className="w-4 h-4 text-primary mr-2" />
                  <span className="text-sm text-muted-foreground">Moremi Game Reserve</span>
                </div>
                <h3 className="text-lg font-bold mb-2">Predator Capital</h3>
                <p className="text-sm text-muted-foreground">Excellent big cat sightings and diverse wildlife in beautiful landscapes.</p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
                alt="Khwai Concession community area"
                className="w-full h-48 object-cover"
              />
              <CardContent className="p-6">
                <div className="flex items-center mb-2">
                  <MapPin className="w-4 h-4 text-primary mr-2" />
                  <span className="text-sm text-muted-foreground">Khwai Concession</span>
                </div>
                <h3 className="text-lg font-bold mb-2">Community Conservation</h3>
                <p className="text-sm text-muted-foreground">Wildlife viewing combined with authentic cultural experiences.</p>
              </CardContent>
            </Card>

            <Card className="overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
                alt="Chobe riverfront elephants"
                className="w-full h-48 object-cover"
              />
              <CardContent className="p-6">
                <div className="flex items-center mb-2">
                  <MapPin className="w-4 h-4 text-primary mr-2" />
                  <span className="text-sm text-muted-foreground">Chobe Riverfront</span>
                </div>
                <h3 className="text-lg font-bold mb-2">Elephant Paradise</h3>
                <p className="text-sm text-muted-foreground">Spectacular elephant herds and river wildlife viewing opportunities.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Booking Call to Action */}
      <section className="py-20 safari-gradient text-white" data-testid="budget-safari-cta">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold font-serif mb-6">Ready for Your Budget Safari Adventure?</h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto opacity-90">
            Experience authentic Botswana wildlife on a budget without compromising on safety, professional guiding, or memorable experiences.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={openEnquiryModal}
              className="bg-white hover:bg-gray-100 text-primary px-8 py-4 text-lg font-semibold"
              data-testid="budget-safari-enquire"
            >
              Get Quote & Availability
            </Button>
            <a 
              href={whatsappUrl}
              className="border-2 border-white hover:bg-white hover:text-primary text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center space-x-3"
              target="_blank" 
              rel="noopener noreferrer"
              data-testid="budget-safari-whatsapp"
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
