import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/lib/seo";
import { Leaf, Heart, Users, Award, Recycle, Globe, TreePine, Droplets, GraduationCap, Palette, BookOpen, Gift, Camera } from "lucide-react";

export default function Sustainability() {
  const openEnquiryModal = () => {
    const event = new CustomEvent('openEnquiryModal');
    window.dispatchEvent(event);
  };

  const whatsappUrl = "https://wa.me/26776724642?text=Hi%20Jungle%20Journeys,%20I'd%20like%20to%20learn%20about%20your%20sustainability%20practices.";

  const sustainabilityPillars = [
    {
      icon: Leaf,
      title: "Environmental Conservation",
      description: "Protecting Botswana's pristine ecosystems through responsible tourism practices and direct conservation support.",
      initiatives: [
        "Leave No Trace camping principles",
        "Renewable energy use in camps",
        "Waste minimization and recycling",
        "Water conservation practices",
        "Wildlife habitat protection"
      ]
    },
    {
      icon: Users,
      title: "Community Empowerment",
      description: "Supporting local communities through employment, education, and sustainable economic development.",
      initiatives: [
        "Local employment prioritization",
        "Skills training and development",
        "Community tourism partnerships",
        "Education program support",
        "Healthcare facility assistance"
      ]
    },
    {
      icon: Heart,
      title: "Cultural Preservation",
      description: "Respecting and preserving traditional cultures while providing authentic cultural exchange experiences.",
      initiatives: [
        "San people cultural programs",
        "Traditional craft promotion",
        "Language preservation support",
        "Cultural site protection",
        "Respectful cultural interactions"
      ]
    },
    {
      icon: Award,
      title: "Responsible Tourism",
      description: "Operating according to international responsible tourism standards and best practices.",
      initiatives: [
        "Small group sizes",
        "Seasonal area rotation",
        "Wildlife disturbance minimization",
        "Educational focus on conservation",
        "Transparent business practices"
      ]
    }
  ];

  const conservationPartnerships = [
    {
      organization: "Botswana Wildlife Management Association",
      partnership: "Anti-poaching support and wildlife monitoring programs",
      impact: "Funding for ranger equipment and training"
    },
    {
      organization: "Local Community Trusts",
      partnership: "Community-based conservation initiatives",
      impact: "Direct revenue sharing and employment opportunities"
    },
    {
      organization: "Okavango Research Institute",
      partnership: "Wildlife research and data collection",
      impact: "Scientific data for conservation planning"
    },
    {
      organization: "Save the Rhino Trust",
      partnership: "Rhino conservation and protection efforts",
      impact: "Financial support for monitoring programs"
    }
  ];

  const environmentalPractices = [
    {
      icon: TreePine,
      title: "Carbon Footprint Reduction",
      practices: [
        "Solar power systems in mobile camps",
        "Efficient vehicle routing and maintenance",
        "Local sourcing to reduce transport emissions",
        "Tree planting offset programs"
      ]
    },
    {
      icon: Droplets,
      title: "Water Conservation",
      practices: [
        "Water-saving fixtures and practices",
        "Greywater recycling systems",
        "Natural water source protection",
        "Guest education on water scarcity"
      ]
    },
    {
      icon: Recycle,
      title: "Waste Management",
      practices: [
        "Comprehensive recycling programs",
        "Biodegradable product prioritization",
        "Plastic reduction initiatives",
        "Proper waste disposal protocols"
      ]
    },
    {
      icon: Globe,
      title: "Ecosystem Protection",
      practices: [
        "Designated camping areas only",
        "Vegetation damage prevention",
        "Wildlife corridor respect",
        "Habitat restoration support"
      ]
    }
  ];

  return (
    <>
      <SEO 
        title="Sustainability & Conservation | Jungle Journeys Mobile Safaris"
        description="Our commitment to responsible tourism, environmental conservation, and community empowerment in Botswana. Supporting local communities and protecting wildlife habitats."
        keywords="sustainable safari, responsible tourism, conservation Botswana, community empowerment, eco-friendly safari, wildlife conservation"
      />

      {/* Hero Section */}
      <section className="relative py-32 pt-24 overflow-hidden" data-testid="sustainability-hero">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/impalas-waterhole.jpg"
            alt="Impalas gathering at a reflective Botswana waterhole"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl lg:text-6xl font-bold font-serif mb-6" data-testid="sustainability-title">
            Sustainability & Conservation
          </h1>
          <p className="text-xl lg:text-2xl max-w-4xl mx-auto opacity-90">
            Our commitment to responsible tourism practices that protect Botswana's incredible ecosystems while empowering local communities.
          </p>
        </div>
      </section>

      {/* Our Commitment */}
      <section className="py-20 bg-background" data-testid="our-commitment">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Our Sustainability Commitment</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We believe that tourism should benefit wildlife, communities, and the environment. Every safari contributes to conservation and community development.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {sustainabilityPillars.map((pillar, index) => (
              <Card key={index} className="p-6 hover:shadow-lg transition-shadow" data-testid={`pillar-${index}`}>
                <CardContent className="p-0">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <pillar.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-3">{pillar.title}</h3>
                      <p className="text-muted-foreground mb-4 leading-relaxed">{pillar.description}</p>
                      <ul className="space-y-2">
                        {pillar.initiatives.map((initiative, initiativeIndex) => (
                          <li key={initiativeIndex} className="flex items-center text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                            {initiative}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Environmental Practices */}
      <section className="py-20 bg-muted" data-testid="environmental-practices">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Environmental Practices</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Concrete actions we take every day to minimize our environmental impact and protect Botswana's natural heritage.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {environmentalPractices.map((practice, index) => (
              <Card key={index} className="text-center p-6" data-testid={`practice-${index}`}>
                <CardContent className="p-0">
                  <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                    <practice.icon className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="text-lg font-bold mb-4">{practice.title}</h3>
                  <ul className="text-sm text-muted-foreground space-y-2 text-left">
                    {practice.practices.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-start">
                        <div className="w-1.5 h-1.5 bg-primary rounded-full mr-2 mt-2 flex-shrink-0"></div>
                        {item}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Conservation Partnerships */}
      <section className="py-20 bg-background" data-testid="conservation-partnerships">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Conservation Partnerships</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We work with established conservation organizations to maximize our positive impact on wildlife and ecosystems.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {conservationPartnerships.map((partnership, index) => (
              <Card key={index} className="p-6" data-testid={`partnership-${index}`}>
                <CardContent className="p-0">
                  <h3 className="text-lg font-bold mb-3">{partnership.organization}</h3>
                  <p className="text-muted-foreground mb-3 leading-relaxed">{partnership.partnership}</p>
                  <div className="p-3 bg-accent/10 rounded-lg">
                    <p className="text-sm font-medium text-primary">Impact: {partnership.impact}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Community Impact */}
      <section className="py-20 bg-muted" data-testid="community-impact">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Community Impact</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Measurable positive impact on local communities through employment, education, and economic development.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-8">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-primary mb-2">85%</div>
                <div className="text-lg font-medium text-foreground mb-2">Local Employment</div>
                <p className="text-sm text-muted-foreground">Of our staff are from local communities, providing sustainable income and career development.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-8">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-primary mb-2">12</div>
                <div className="text-lg font-medium text-foreground mb-2">Community Projects</div>
                <p className="text-sm text-muted-foreground">Active support for schools, healthcare facilities, and infrastructure development projects.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-8">
              <CardContent className="p-0">
                <div className="text-4xl font-bold text-primary mb-2">$45K</div>
                <div className="text-lg font-medium text-foreground mb-2">Annual Contribution</div>
                <p className="text-sm text-muted-foreground">Direct financial contributions to conservation and community development programs.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Guest Participation */}
      <section className="py-20 bg-background" data-testid="guest-participation">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">How You Can Contribute</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Every guest can participate in our conservation and community efforts during their safari experience.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="text-center p-6">
              <CardContent className="p-0">
                <GraduationCap className="w-9 h-9 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-3">Educational Visits</h3>
                <p className="text-sm text-muted-foreground">Optional visits to local schools and community projects to see conservation education in action.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <Palette className="w-9 h-9 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-3">Cultural Purchases</h3>
                <p className="text-sm text-muted-foreground">Support local artisans by purchasing authentic crafts directly from community members.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <BookOpen className="w-9 h-9 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-3">Learning Programs</h3>
                <p className="text-sm text-muted-foreground">Participate in conservation education sessions about wildlife protection and ecosystem health.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <Gift className="w-9 h-9 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-3">Donation Matching</h3>
                <p className="text-sm text-muted-foreground">We match guest donations to approved conservation and community development projects.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <Camera className="w-9 h-9 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-3">Citizen Science</h3>
                <p className="text-sm text-muted-foreground">Contribute wildlife photos and sighting data to research databases and monitoring programs.</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6">
              <CardContent className="p-0">
                <Leaf className="w-9 h-9 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-3">Carbon Offsetting</h3>
                <p className="text-sm text-muted-foreground">Optional carbon offset programs through verified tree planting and renewable energy projects.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 safari-gradient text-white" data-testid="sustainability-cta">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold font-serif mb-6">Travel with Purpose</h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto opacity-90">
            Join us in creating positive impact through responsible tourism. Your safari adventure directly supports conservation and community development in Botswana.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={openEnquiryModal}
              className="bg-white hover:bg-gray-100 text-primary px-8 py-4 text-lg font-semibold"
              data-testid="sustainability-plan-safari"
            >
              Plan Responsible Safari
            </Button>
            <a 
              href={whatsappUrl}
              className="border-2 border-white hover:bg-white hover:text-primary text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center space-x-3"
              target="_blank" 
              rel="noopener noreferrer"
              data-testid="sustainability-whatsapp"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.690"/>
              </svg>
              <span>Learn More</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
