import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/lib/seo";
import { Shield, Heart, Phone, Users, AlertTriangle, CheckCircle, MapPin, Clock } from "lucide-react";

export default function Safety() {
  const openEnquiryModal = () => {
    const event = new CustomEvent('openEnquiryModal');
    window.dispatchEvent(event);
  };

  const whatsappUrl = "https://wa.me/26776986450?text=Hi%20Jungle%20Journeys,%20I'd%20like%20to%20learn%20about%20your%20safety%20protocols.";

  const safetyFeatures = [
    {
      icon: Shield,
      title: "Advanced EMT Leadership",
      description: "Every safari is personally led by Rutendo Fernando, a licensed Advanced Emergency Medical Technician.",
      details: [
        "Licensed Advanced EMT certification",
        "Current CPR and First Aid training",
        "Wilderness medicine expertise",
        "Emergency response protocols",
        "Ongoing professional development"
      ]
    },
    {
      icon: Heart,
      title: "Comprehensive Medical Kit",
      description: "Professional-grade medical equipment and medications for emergency situations in remote areas.",
      details: [
        "Advanced life support equipment",
        "Emergency medications",
        "Trauma care supplies",
        "Airway management tools",
        "Communication devices"
      ]
    },
    {
      icon: Phone,
      title: "Emergency Communications",
      description: "Multiple communication systems ensure help is always within reach, even in remote locations.",
      details: [
        "Satellite communication devices",
        "Emergency beacons (PLBs)",
        "Two-way radio systems",
        "GPS tracking devices",
        "Backup power systems"
      ]
    },
    {
      icon: Users,
      title: "Evacuation Partnerships",
      description: "Established relationships with medical evacuation services and emergency response teams.",
      details: [
        "Medical evacuation insurance",
        "Helicopter evacuation services",
        "Ground ambulance coordination",
        "Hospital transfer protocols",
        "International medical assistance"
      ]
    }
  ];

  const protocolSteps = [
    {
      step: "1",
      title: "Pre-Safari Health Briefing",
      description: "Comprehensive health assessment and safety briefing before departure."
    },
    {
      step: "2", 
      title: "Daily Safety Checks",
      description: "Regular safety equipment inspections and guest wellness monitoring."
    },
    {
      step: "3",
      title: "Emergency Response",
      description: "Immediate medical assessment and stabilization if incidents occur."
    },
    {
      step: "4",
      title: "Evacuation Coordination",
      description: "Rapid coordination with evacuation services and medical facilities."
    }
  ];

  const wildlifeSafety = [
    {
      animal: "Elephants",
      precautions: [
        "Maintain safe distance (minimum 25 meters)",
        "Never block escape routes",
        "Recognize warning signs",
        "Vehicle positioning protocols"
      ]
    },
    {
      animal: "Big Cats",
      precautions: [
        "No sudden movements or loud noises",
        "Remain seated in vehicles",
        "Proper torch protocols at night",
        "Camp perimeter awareness"
      ]
    },
    {
      animal: "Hippos & Crocodiles",
      precautions: [
        "No swimming in natural water",
        "Safe water collection procedures",
        "Evening/dawn water awareness",
        "Boat safety protocols"
      ]
    },
    {
      animal: "Snakes & Spiders",
      precautions: [
        "Proper tent zipping procedures",
        "Shoe and clothing checks",
        "Torch use after dark",
        "Immediate bite protocols"
      ]
    }
  ];

  return (
    <>
      <SEO 
        title="Safety & Medical Preparedness | Jungle Journeys Mobile Safaris"
        description="Comprehensive safety protocols and medical preparedness. Every safari led by licensed Advanced EMT with professional medical equipment and emergency evacuation services."
        keywords="safari safety, EMT medical support, wilderness safety, emergency evacuation, medical preparedness, safari protocols"
      />

      {/* Hero Section */}
      <section className="relative py-32 pt-24 overflow-hidden" data-testid="safety-hero">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="Professional EMT medical equipment and safety protocols in safari setting"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl lg:text-6xl font-bold font-serif mb-6" data-testid="safety-title">
            Safety & Medical Preparedness
          </h1>
          <p className="text-xl lg:text-2xl max-w-4xl mx-auto opacity-90">
            Your safety is our highest priority. Every safari is led by a licensed Advanced EMT with comprehensive medical preparedness and emergency protocols.
          </p>
        </div>
      </section>

      {/* EMT Leadership */}
      <section className="py-20 bg-background" data-testid="emt-leadership">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">EMT-Led Safari Advantage</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Having a licensed Advanced EMT personally lead every safari provides unparalleled medical support and emergency preparedness.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="p-8">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <h3 className="text-2xl font-bold font-serif mb-6">Rutendo Fernando - Founder & EMT</h3>
                    <p className="text-muted-foreground mb-6 leading-relaxed">
                      "As a licensed Advanced Emergency Medical Technician, I personally accompany every safari to ensure the highest standards of safety and medical care. Your wellbeing is my personal responsibility, allowing you to fully immerse yourself in the wonder of Botswana's wilderness."
                    </p>
                    <div className="space-y-3">
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-primary" />
                        <span className="text-sm">Licensed Advanced EMT</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-primary" />
                        <span className="text-sm">Wilderness Medicine Training</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-primary" />
                        <span className="text-sm">Emergency Response Certified</span>
                      </div>
                      <div className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-primary" />
                        <span className="text-sm">CPR & First Aid Instructor</span>
                      </div>
                    </div>
                  </div>
                  <div className="text-center">
                    <div className="w-32 h-32 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
                      <Shield className="w-16 h-16 text-primary" />
                    </div>
                    <h4 className="text-lg font-bold mb-2">Advanced EMT</h4>
                    <p className="text-sm text-muted-foreground">Licensed & Current</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Safety Features */}
      <section className="py-20 bg-muted" data-testid="safety-features">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Comprehensive Safety Systems</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Multiple layers of safety preparation ensure we're ready for any situation in the wilderness.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {safetyFeatures.map((feature, index) => (
              <Card key={index} className="p-6" data-testid={`safety-feature-${index}`}>
                <CardContent className="p-0">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <feature.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                      <p className="text-muted-foreground mb-4 leading-relaxed">{feature.description}</p>
                      <ul className="space-y-2">
                        {feature.details.map((detail, detailIndex) => (
                          <li key={detailIndex} className="flex items-center text-sm text-muted-foreground">
                            <div className="w-1.5 h-1.5 bg-primary rounded-full mr-3 flex-shrink-0"></div>
                            {detail}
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

      {/* Emergency Protocols */}
      <section className="py-20 bg-background" data-testid="emergency-protocols">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Emergency Response Protocols</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our systematic approach to emergency situations ensures rapid, professional response when needed.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {protocolSteps.map((protocol, index) => (
              <div key={index} className="text-center" data-testid={`protocol-${index}`}>
                <div className="w-16 h-16 mx-auto mb-4 bg-primary rounded-full flex items-center justify-center text-white text-2xl font-bold">
                  {protocol.step}
                </div>
                <h3 className="text-lg font-bold mb-3">{protocol.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{protocol.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Medical Equipment */}
      <section className="py-20 bg-muted" data-testid="medical-equipment">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Medical Equipment & Supplies</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Professional-grade medical equipment travels with every safari to handle emergencies in remote locations.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <Heart className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-3">Cardiac Care</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Automated External Defibrillator (AED)</li>
                  <li>• Cardiac medications</li>
                  <li>• Blood pressure monitoring</li>
                  <li>• Pulse oximeter</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <AlertTriangle className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-3">Trauma Care</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Trauma supplies & bandages</li>
                  <li>• Splinting materials</li>
                  <li>• Bleeding control equipment</li>
                  <li>• Pain management medications</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <Phone className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-3">Communication</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Satellite communicator</li>
                  <li>• Emergency beacon (PLB)</li>
                  <li>• Two-way radios</li>
                  <li>• GPS tracking devices</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <Shield className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-3">Respiratory Care</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Airway management tools</li>
                  <li>• Oxygen delivery systems</li>
                  <li>• Nebulizer treatments</li>
                  <li>• Allergy medications</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <MapPin className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-3">Environmental</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Snakebite treatment protocol</li>
                  <li>• Heat illness management</li>
                  <li>• Insect bite treatments</li>
                  <li>• Water purification tablets</li>
                </ul>
              </CardContent>
            </Card>

            <Card className="p-6 text-center">
              <CardContent className="p-0">
                <Clock className="w-8 h-8 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-3">Chronic Conditions</h3>
                <ul className="text-sm text-muted-foreground space-y-1">
                  <li>• Diabetes management</li>
                  <li>• Blood pressure medications</li>
                  <li>• Asthma treatments</li>
                  <li>• Prescription backup supplies</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Wildlife Safety */}
      <section className="py-20 bg-background" data-testid="wildlife-safety">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Wildlife Safety Protocols</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Comprehensive guidelines for safe wildlife encounters ensure both guest safety and animal welfare.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {wildlifeSafety.map((wildlife, index) => (
              <Card key={index} className="p-6" data-testid={`wildlife-safety-${index}`}>
                <CardContent className="p-0">
                  <h3 className="text-xl font-bold mb-4">{wildlife.animal}</h3>
                  <ul className="space-y-3">
                    {wildlife.precautions.map((precaution, precautionIndex) => (
                      <li key={precautionIndex} className="flex items-start space-x-3">
                        <AlertTriangle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">{precaution}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Guest Preparation */}
      <section className="py-20 bg-muted" data-testid="guest-preparation">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Guest Health Preparation</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Proper preparation before your safari ensures the safest and most enjoyable experience possible.
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <Card className="p-8">
              <CardContent className="p-0">
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="text-xl font-bold mb-6">Medical Recommendations</h3>
                    <ul className="space-y-3">
                      <li className="flex items-start space-x-3">
                        <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">Consult travel medicine doctor 4-6 weeks before departure</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">Update routine vaccinations (MMR, DPT, flu)</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">Consider malaria prophylaxis medication</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">Yellow fever vaccination certificate required</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <CheckCircle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">Hepatitis A & B vaccination recommended</span>
                      </li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-bold mb-6">Essential Information to Share</h3>
                    <ul className="space-y-3">
                      <li className="flex items-start space-x-3">
                        <AlertTriangle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">Current medical conditions and medications</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <AlertTriangle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">Known allergies (medications, foods, insects)</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <AlertTriangle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">Emergency contact information</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <AlertTriangle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">Travel insurance details</span>
                      </li>
                      <li className="flex items-start space-x-3">
                        <AlertTriangle className="w-4 h-4 text-primary mt-0.5 flex-shrink-0" />
                        <span className="text-sm text-muted-foreground">Special dietary requirements or mobility needs</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 safari-gradient text-white" data-testid="safety-cta">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold font-serif mb-6">Safari with Confidence</h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto opacity-90">
            Experience the wilderness knowing that professional medical care and comprehensive safety protocols are always with you.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={openEnquiryModal}
              className="bg-white hover:bg-gray-100 text-primary px-8 py-4 text-lg font-semibold"
              data-testid="safety-plan-safari"
            >
              Plan Safe Safari
            </Button>
            <a 
              href={whatsappUrl}
              className="border-2 border-white hover:bg-white hover:text-primary text-white px-8 py-4 rounded-lg text-lg font-semibold transition-all duration-300 flex items-center space-x-3"
              target="_blank" 
              rel="noopener noreferrer"
              data-testid="safety-whatsapp"
            >
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.690"/>
              </svg>
              <span>Discuss Safety</span>
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
