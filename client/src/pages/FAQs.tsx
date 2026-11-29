import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import SEO from "@/lib/seo";
import { faqs } from "@/data/content";
import { Search, MessageCircle, Phone, Mail, Calendar, PawPrint, HeartPulse, Backpack, Leaf } from "lucide-react";

export default function FAQs() {
  const [searchTerm, setSearchTerm] = useState("");

  const openEnquiryModal = () => {
    const event = new CustomEvent('openEnquiryModal');
    window.dispatchEvent(event);
  };

  const whatsappUrl = "https://wa.me/26776724642?text=Hi%20Jungle%20Journeys,%20I%20have%20a%20question%20about%20safaris.";

  const faqCategories = [
    {
      title: "Booking & Planning",
      icon: Calendar,
      faqs: faqs.filter(faq => 
        faq.question.toLowerCase().includes("book") || 
        faq.question.toLowerCase().includes("payment") ||
        faq.question.toLowerCase().includes("customiz")
      )
    },
    {
      title: "Safari Experience",
      icon: PawPrint,
      faqs: faqs.filter(faq => 
        faq.question.toLowerCase().includes("wildlife") ||
        faq.question.toLowerCase().includes("time") ||
        faq.question.toLowerCase().includes("visit")
      )
    },
    {
      title: "Safety & Health",
      icon: HeartPulse,
      faqs: faqs.filter(faq => 
        faq.question.toLowerCase().includes("safety") ||
        faq.question.toLowerCase().includes("emt") ||
        faq.question.toLowerCase().includes("medical")
      )
    },
    {
      title: "Practical Information",
      icon: Backpack,
      faqs: faqs.filter(faq => 
        faq.question.toLowerCase().includes("pack") ||
        faq.question.toLowerCase().includes("dietary") ||
        faq.question.toLowerCase().includes("families")
      )
    },
    {
      title: "Sustainability",
      icon: Leaf,
      faqs: faqs.filter(faq => 
        faq.question.toLowerCase().includes("sustainable") ||
        faq.question.toLowerCase().includes("tourism")
      )
    }
  ];

  const filteredFaqs = searchTerm 
    ? faqs.filter(faq => 
        faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
        faq.answer.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : faqs;

  return (
    <>
      <SEO 
        title="Frequently Asked Questions | Jungle Journeys Mobile Safaris"
        description="Get answers to common questions about Botswana safari booking, safety, packing, best times to visit, and our EMT-led mobile safari experiences."
        keywords="safari FAQ, Botswana safari questions, mobile safari booking, safari safety questions, EMT safari answers"
      />

      {/* Hero Section */}
      <section className="relative py-32 pt-24 overflow-hidden" data-testid="faqs-hero">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/impalas-waterhole.jpg"
            alt="Herd of impalas gathered beside a Botswana waterhole"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl lg:text-6xl font-bold font-serif mb-6" data-testid="faqs-title">
            Frequently Asked Questions
          </h1>
          <p className="text-xl lg:text-2xl max-w-4xl mx-auto opacity-90">
            Find answers to common questions about our EMT-led mobile safaris, booking process, safety protocols, and Botswana travel preparation.
          </p>
        </div>
      </section>

      {/* Search Bar */}
      <section className="py-12 bg-background" data-testid="faq-search">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-muted-foreground w-5 h-5" />
              <input
                type="text"
                placeholder="Search frequently asked questions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-12 pr-4 py-4 text-lg border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent bg-background"
                data-testid="faq-search-input"
              />
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Content */}
      {!searchTerm ? (
        /* Category-based FAQs */
        <section className="pb-20 bg-background" data-testid="faq-categories">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            {faqCategories.map((category, categoryIndex) => (
              category.faqs.length > 0 && (
                <div key={categoryIndex} className="mb-12" data-testid={`faq-category-${categoryIndex}`}>
                  <div className="flex items-center mb-8">
                    <category.icon className="w-8 h-8 mr-4 text-primary" />
                    <h2 className="text-2xl lg:text-3xl font-bold font-serif text-foreground">{category.title}</h2>
                  </div>
                  
                  <Card>
                    <CardContent className="p-0">
                      <Accordion type="single" collapsible className="w-full">
                        {category.faqs.map((faq, faqIndex) => (
                          <AccordionItem key={faqIndex} value={`item-${categoryIndex}-${faqIndex}`}>
                            <AccordionTrigger className="px-6 py-4 text-left hover:no-underline hover:bg-muted/50">
                              <span className="font-medium text-foreground">{faq.question}</span>
                            </AccordionTrigger>
                            <AccordionContent className="px-6 pb-4">
                              <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </CardContent>
                  </Card>
                </div>
              )
            ))}
          </div>
        </section>
      ) : (
        /* Search Results */
        <section className="pb-20 bg-background" data-testid="faq-search-results">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-foreground mb-2">
                Search Results ({filteredFaqs.length} found)
              </h2>
              <p className="text-muted-foreground">
                Results for "{searchTerm}"
              </p>
            </div>

            {filteredFaqs.length > 0 ? (
              <Card>
                <CardContent className="p-0">
                  <Accordion type="single" collapsible className="w-full">
                    {filteredFaqs.map((faq, index) => (
                      <AccordionItem key={index} value={`search-item-${index}`}>
                        <AccordionTrigger className="px-6 py-4 text-left hover:no-underline hover:bg-muted/50">
                          <span className="font-medium text-foreground">{faq.question}</span>
                        </AccordionTrigger>
                        <AccordionContent className="px-6 pb-4">
                          <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </CardContent>
              </Card>
            ) : (
              <Card className="p-8 text-center">
                <CardContent className="p-0">
                  <Search className="w-12 h-12 mb-4 mx-auto text-primary" />
                  <h3 className="text-xl font-bold mb-2">No results found</h3>
                  <p className="text-muted-foreground mb-4">
                    We couldn't find any FAQs matching your search. Try different keywords or contact us directly.
                  </p>
                  <Button onClick={() => setSearchTerm("")} variant="outline" data-testid="clear-search">
                    Clear Search
                  </Button>
                </CardContent>
              </Card>
            )}
          </div>
        </section>
      )}

      {/* Quick Actions */}
      <section className="py-20 bg-muted" data-testid="faq-quick-actions">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Still Have Questions?</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Our team is ready to provide personalized answers and help you plan the perfect safari experience.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <MessageCircle className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-4">WhatsApp Chat</h3>
                <p className="text-muted-foreground mb-6 text-sm">
                  Get instant answers to your questions via WhatsApp. Our team responds quickly during business hours.
                </p>
                <a 
                  href={whatsappUrl}
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                  data-testid="faq-whatsapp"
                >
                  Chat on WhatsApp
                </a>
              </CardContent>
            </Card>

            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <Phone className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-4">Phone Call</h3>
                <p className="text-muted-foreground mb-6 text-sm">
                  Speak directly with our safari experts for detailed planning and personalized recommendations.
                </p>
                <a 
                  href="tel:+26776724642"
                  className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-medium transition-colors"
                  data-testid="faq-phone"
                >
                  Call +267 76724642
                </a>
              </CardContent>
            </Card>

            <Card className="text-center p-8 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-4">Detailed Enquiry</h3>
                <p className="text-muted-foreground mb-6 text-sm">
                  Send us a detailed enquiry form for comprehensive safari planning and custom itinerary design.
                </p>
                <Button 
                  onClick={openEnquiryModal}
                  className="px-6 py-3"
                  data-testid="faq-enquiry"
                >
                  Send Enquiry
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Popular Questions */}
      <section className="py-20 bg-background" data-testid="popular-questions">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Most Popular Questions</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              The questions we hear most often from safari travelers planning their Botswana adventure.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <Card className="p-6">
              <CardContent className="p-0">
                <h3 className="font-bold text-lg mb-3">When is the best time to visit?</h3>
                <p className="text-muted-foreground text-sm">The dry season (May-September) offers excellent wildlife viewing, while the wet season provides lush landscapes and fewer crowds.</p>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <h3 className="font-bold text-lg mb-3">What makes your safaris EMT-led?</h3>
                <p className="text-muted-foreground text-sm">Our founder Rutendo Fernando is a licensed Advanced EMT who personally accompanies every safari for professional medical support.</p>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <h3 className="font-bold text-lg mb-3">How far in advance should I book?</h3>
                <p className="text-muted-foreground text-sm">We recommend booking 2-6 months in advance, especially for dry season safaris when demand is highest.</p>
              </CardContent>
            </Card>

            <Card className="p-6">
              <CardContent className="p-0">
                <h3 className="font-bold text-lg mb-3">Are children welcome on safaris?</h3>
                <p className="text-muted-foreground text-sm">Yes! We welcome families and can customize experiences for different age groups with special rates for children under 12.</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </>
  );
}
