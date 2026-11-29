import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/lib/seo";
import { safariTypes } from "@/data/content";
import { ArrowRight, Check, HeartPulse, Compass, Scale, Tent, Leaf, Heart } from "lucide-react";

export default function Safaris() {
  const openEnquiryModal = () => {
    const event = new CustomEvent('openEnquiryModal');
    window.dispatchEvent(event);
  };

  return (
    <>
      <SEO 
        title="Safari Packages | Jungle Journeys Mobile Safaris"
        description="Explore our range of safari packages in Botswana. From budget-friendly mobile safaris to luxury custom experiences, all EMT-led for your safety."
        keywords="Botswana safari packages, mobile safari, budget safari, custom safari, day trips, corporate safari"
      />

      {/* Hero Section */}
      <section className="relative py-32 pt-24 overflow-hidden" data-testid="safaris-hero">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/cheetah-family.jpg"
            alt="Cheetah and cub resting in Botswana grassland"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl lg:text-6xl font-bold font-serif mb-6" data-testid="safaris-title">
            Safari Experiences
          </h1>
          <p className="text-xl lg:text-2xl max-w-4xl mx-auto opacity-90">
            Choose from our carefully crafted safari packages, each designed to showcase Botswana's incredible wildlife and landscapes with unmatched safety and authenticity.
          </p>
        </div>
      </section>

      {/* Safari Types Overview */}
      <section className="py-20 bg-background" data-testid="safari-types">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Our Safari Offerings</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From budget-friendly adventures to luxury custom experiences, we have the perfect safari for every traveler and budget.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {safariTypes.map((safari, index) => (
              <Card key={safari.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300" data-testid={`safari-card-${safari.id}`}>
                <img 
                  src={safari.image}
                  alt={`${safari.title} - ${safari.shortDescription}`}
                  className="w-full h-64 object-cover"
                />
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold font-serif text-foreground">{safari.title}</h3>
                    <span className="text-lg font-bold text-primary">{safari.pricing}</span>
                  </div>
                  
                  <p className="text-muted-foreground mb-6 leading-relaxed">
                    {safari.description}
                  </p>
                  
                  <ul className="space-y-2 mb-6">
                    {safari.features.slice(0, 4).map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <Check className="w-4 h-4 text-primary mr-3 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <div className="flex gap-3">
                    <Button asChild className="flex-1">
                      <Link href={`/safaris/${safari.slug}`} data-testid={`safari-learn-more-${safari.id}`}>
                        Learn More <ArrowRight className="w-4 h-4 ml-2" />
                      </Link>
                    </Button>
                    <Button 
                      variant="outline"
                      onClick={openEnquiryModal}
                      data-testid={`safari-enquire-${safari.id}`}
                    >
                      Enquire
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Our Safaris */}
      <section className="py-20 bg-muted" data-testid="why-choose-safaris">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Why Choose Our Safaris</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Every safari we offer is designed with your safety, comfort, and authentic experience in mind.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="text-center" data-testid="feature-emt-led">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <HeartPulse className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-3">EMT-Led Safety</h3>
              <p className="text-muted-foreground">Every safari is personally led by our licensed Advanced EMT for unmatched medical preparedness.</p>
            </div>

            <div className="text-center" data-testid="feature-local-guides">
              <div className="w-16 h-16 mx-auto mb-4 bg-secondary/10 rounded-full flex items-center justify-center">
                <Compass className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-3">Expert Local Knowledge</h3>
              <p className="text-muted-foreground">Our guides have deep knowledge of wildlife behavior, terrain, and local cultures.</p>
            </div>

            <div className="text-center" data-testid="feature-flexible">
              <div className="w-16 h-16 mx-auto mb-4 bg-accent/20 rounded-full flex items-center justify-center">
                <Scale className="w-8 h-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-3">Flexible Options</h3>
              <p className="text-muted-foreground">Packages for every budget and travel style, from budget adventures to luxury experiences.</p>
            </div>

            <div className="text-center" data-testid="feature-authentic">
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                <Tent className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-3">Authentic Experiences</h3>
              <p className="text-muted-foreground">Real wilderness adventures with thoughtful touches that ensure comfort.</p>
            </div>

            <div className="text-center" data-testid="feature-sustainable">
              <div className="w-16 h-16 mx-auto mb-4 bg-secondary/10 rounded-full flex items-center justify-center">
                <Leaf className="w-8 h-8 text-secondary" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-3">Sustainable Practices</h3>
              <p className="text-muted-foreground">Low-impact camping and community partnerships that benefit conservation.</p>
            </div>

            <div className="text-center" data-testid="feature-personalized">
              <div className="w-16 h-16 mx-auto mb-4 bg-accent/20 rounded-full flex items-center justify-center">
                <Heart className="w-8 h-8 text-accent-foreground" />
              </div>
              <h3 className="text-xl font-bold font-serif mb-3">Personal Attention</h3>
              <p className="text-muted-foreground">You're never just a booking number - every guest receives individual care.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 safari-gradient text-white" data-testid="safaris-cta">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold font-serif mb-6">Ready to Choose Your Adventure?</h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto opacity-90">
            Let us help you select the perfect safari experience based on your interests, budget, and travel preferences.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={openEnquiryModal}
              className="bg-white hover:bg-gray-100 text-primary px-8 py-4 text-lg font-semibold"
              data-testid="safaris-plan-safari"
            >
              Plan Your Safari
            </Button>
            <Button asChild variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg font-semibold">
              <Link href="/packages" data-testid="safaris-view-packages">View Sample Packages</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
