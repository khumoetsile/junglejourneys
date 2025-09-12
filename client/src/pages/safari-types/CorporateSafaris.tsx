import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/lib/seo";
import { safariTypes } from "@/data/content";
import { Check, ArrowLeft, Users, Shield, Calendar, Target } from "lucide-react";

export default function CorporateSafaris() {
  const corporateSafari = safariTypes.find(s => s.id === "corporate");
  
  const openEnquiryModal = () => {
    const event = new CustomEvent('openEnquiryModal');
    window.dispatchEvent(event);
  };

  if (!corporateSafari) return null;

  const whatsappUrl = "https://wa.me/26776986450?text=Hi%20Jungle%20Journeys,%20I'd%20like%20to%20enquire%20about%20corporate%20and%20group%20safari%20experiences.";

  const corporatePackages = [
    {
      title: "Team Building Safari",
      duration: "2-3 days",
      groupSize: "10-30 people",
      description: "Strengthen team bonds through shared wildlife experiences and outdoor challenges in a unique African setting.",
      features: ["Leadership activities", "Group challenges", "Communication exercises", "Shared meals", "Evening team activities"],
      image: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
    },
    {
      title: "Incentive Travel Safari",
      duration: "3-7 days",
      groupSize: "5-50 people",
      description: "Reward top performers with luxury safari experiences that create lasting memories and motivation.",
      features: ["Luxury accommodations", "Exclusive experiences", "Award ceremonies", "Professional photography", "Custom gifts"],
      image: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
    },
    {
      title: "Conference & Retreat",
      duration: "3-5 days",
      groupSize: "15-100 people",
      description: "Combine business objectives with unique meeting venues in the heart of Botswana's wilderness.",
      features: ["Meeting facilities", "Audio-visual equipment", "Business services", "Networking events", "Breakout sessions"],
      image: "https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=250"
    }
  ];

  const corporateServices = [
    {
      icon: Shield,
      title: "Risk Management",
      description: "Comprehensive safety protocols, medical preparedness, and risk assessment for all corporate groups."
    },
    {
      icon: Users,
      title: "Group Coordination",
      description: "Dedicated team coordinators to manage logistics, dietary requirements, and special needs."
    },
    {
      icon: Calendar,
      title: "Flexible Planning",
      description: "Adaptable itineraries that can accommodate business schedules and last-minute changes."
    },
    {
      icon: Target,
      title: "Objective Achievement",
      description: "Custom activities designed to meet specific corporate goals and team-building objectives."
    }
  ];

  return (
    <>
      <SEO 
        title="Corporate & Group Safaris | Jungle Journeys Mobile Safaris"
        description="Team-building and incentive travel safaris in Botswana. Professional logistics, safety briefings, and customized corporate safari experiences for groups of all sizes."
        keywords="corporate safari Botswana, team building safari, incentive travel, corporate retreat, group safari, business safari"
      />

      {/* Hero Section */}
      <section className="relative py-32 pt-24 overflow-hidden" data-testid="corporate-safari-hero">
        <div className="absolute inset-0 z-0">
          <img 
            src={corporateSafari.image}
            alt="Corporate team building safari in Botswana wilderness"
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
            <h1 className="text-4xl lg:text-6xl font-bold font-serif mb-6" data-testid="corporate-safari-title">
              {corporateSafari.title}
            </h1>
            <p className="text-xl lg:text-2xl opacity-90 leading-relaxed">
              {corporateSafari.description}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-6">
              <div className="flex items-center space-x-2 glass-morphism rounded-full px-4 py-2">
                <span className="text-lg font-bold">{corporateSafari.pricing}</span>
              </div>
              <div className="flex items-center space-x-2 glass-morphism rounded-full px-4 py-2">
                <Users className="w-4 h-4" />
                <span>5-100+ people</span>
              </div>
              <div className="flex items-center space-x-2 glass-morphism rounded-full px-4 py-2">
                <Shield className="w-4 h-4" />
                <span>EMT safety oversight</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate Package Options */}
      <section className="py-20 bg-background" data-testid="corporate-packages">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Corporate Safari Packages</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Strengthen teams, reward performance, and achieve business objectives in the unique setting of Botswana's wilderness.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {corporatePackages.map((pkg, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow duration-300" data-testid={`corporate-package-${index}`}>
                <img 
                  src={pkg.image}
                  alt={pkg.title}
                  className="w-full h-48 object-cover"
                />
                <CardContent className="p-6">
                  <h3 className="text-xl font-bold font-serif mb-3">{pkg.title}</h3>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4 text-sm text-muted-foreground">
                    <div>
                      <span className="font-medium">Duration:</span> {pkg.duration}
                    </div>
                    <div>
                      <span className="font-medium">Group Size:</span> {pkg.groupSize}
                    </div>
                  </div>
                  
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {pkg.description}
                  </p>
                  
                  <ul className="space-y-2 mb-6">
                    {pkg.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center text-sm">
                        <Check className="w-4 h-4 text-primary mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>

                  <Button 
                    onClick={openEnquiryModal}
                    className="w-full"
                    data-testid={`corporate-enquire-${index}`}
                  >
                    Request Proposal
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Services */}
      <section className="py-20 bg-muted" data-testid="corporate-services">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Professional Corporate Services</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              We handle every detail so you can focus on your team and business objectives.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {corporateServices.map((service, index) => (
              <div key={index} className="text-center" data-testid={`corporate-service-${index}`}>
                <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                  <service.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold font-serif mb-3">{service.title}</h3>
                <p className="text-muted-foreground">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Corporate Safaris */}
      <section className="py-20 bg-background" data-testid="why-corporate-safaris">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Why Safari for Corporate Events?</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The African wilderness provides a unique environment for corporate team building and incentive travel.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <span className="text-4xl mb-4 block">🤝</span>
                <h3 className="text-lg font-bold mb-3">Shared Experiences</h3>
                <p className="text-muted-foreground text-sm">Wildlife encounters create lasting shared memories that strengthen team bonds beyond the office environment.</p>
              </CardContent>
            </Card>

            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <span className="text-4xl mb-4 block">🌟</span>
                <h3 className="text-lg font-bold mb-3">Unique Setting</h3>
                <p className="text-muted-foreground text-sm">The African wilderness provides an inspiring backdrop that breaks routine and stimulates creative thinking.</p>
              </CardContent>
            </Card>

            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <span className="text-4xl mb-4 block">💪</span>
                <h3 className="text-lg font-bold mb-3">Challenge & Growth</h3>
                <p className="text-muted-foreground text-sm">Outdoor challenges and new experiences promote personal growth and team collaboration skills.</p>
              </CardContent>
            </Card>

            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <span className="text-4xl mb-4 block">🎯</span>
                <h3 className="text-lg font-bold mb-3">Achievement Focus</h3>
                <p className="text-muted-foreground text-sm">Safari activities naturally promote goal-setting, planning, and achievement recognition.</p>
              </CardContent>
            </Card>

            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <span className="text-4xl mb-4 block">📱</span>
                <h3 className="text-lg font-bold mb-3">Digital Detox</h3>
                <p className="text-muted-foreground text-sm">Remote wilderness locations encourage disconnection from devices and reconnection with colleagues.</p>
              </CardContent>
            </Card>

            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <span className="text-4xl mb-4 block">🏆</span>
                <h3 className="text-lg font-bold mb-3">Motivation & Reward</h3>
                <p className="text-muted-foreground text-sm">Exclusive safari experiences serve as powerful incentives and recognition for outstanding performance.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Logistics & Planning */}
      <section className="py-20 bg-muted" data-testid="logistics-planning">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Comprehensive Event Management</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              From initial planning to final execution, we manage every aspect of your corporate safari event.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold font-serif mb-6">Pre-Event Planning</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium">Needs Assessment</h4>
                    <p className="text-sm text-muted-foreground">Detailed consultation to understand objectives, group dynamics, and preferences.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium">Custom Itinerary Design</h4>
                    <p className="text-sm text-muted-foreground">Tailored programs that balance business objectives with safari experiences.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium">Risk Assessment</h4>
                    <p className="text-sm text-muted-foreground">Comprehensive safety planning and emergency preparedness protocols.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium">Logistics Coordination</h4>
                    <p className="text-sm text-muted-foreground">Transportation, accommodation, and meal planning for groups of all sizes.</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold font-serif mb-6">During the Event</h3>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium">Dedicated Event Manager</h4>
                    <p className="text-sm text-muted-foreground">On-site coordinator to ensure smooth execution and handle any issues.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium">Professional Facilitation</h4>
                    <p className="text-sm text-muted-foreground">Experienced facilitators for team-building activities and group dynamics.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium">24/7 Support</h4>
                    <p className="text-sm text-muted-foreground">Round-the-clock assistance and EMT-led medical support throughout the event.</p>
                  </div>
                </div>
                <div className="flex items-start space-x-3">
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium">Documentation</h4>
                    <p className="text-sm text-muted-foreground">Professional photography and videography to capture memorable moments.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 safari-gradient text-white" data-testid="corporate-safari-cta">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold font-serif mb-6">Plan Your Corporate Safari Event</h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto opacity-90">
            Create unforgettable team experiences and achieve your corporate objectives in the heart of Africa's wilderness. Let us handle the details while you focus on your team.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={openEnquiryModal}
              className="bg-white hover:bg-gray-100 text-primary px-8 py-4 text-lg font-semibold"
              data-testid="corporate-safari-enquire"
            >
              Request Corporate Proposal
            </Button>
            <a 
              href={whatsappUrl}
              className="border-2 border-white hover:bg-white hover:text-primary text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center space-x-3"
              target="_blank" 
              rel="noopener noreferrer"
              data-testid="corporate-safari-whatsapp"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.690"/>
              </svg>
              <span>Discuss Requirements</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
