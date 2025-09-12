import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import SEO from "@/lib/seo";
import { siteConfig } from "@/data/content";
import { MapPin, Phone, Mail, Clock, MessageCircle, Send } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  preferredContact: string;
}

export default function Contact() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    preferredContact: 'email'
  });

  const { toast } = useToast();

  const contactMutation = useMutation({
    mutationFn: async (data: ContactFormData) => {
      const response = await apiRequest('POST', '/api/contact', data);
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Message Sent",
        description: "Thank you for your message! We'll respond within 24 hours.",
      });
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        preferredContact: 'email'
      });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again or contact us directly.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    contactMutation.mutate(formData);
  };

  const handleInputChange = (field: keyof ContactFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const openEnquiryModal = () => {
    const event = new CustomEvent('openEnquiryModal');
    window.dispatchEvent(event);
  };

  return (
    <>
      <SEO 
        title="Contact Us | Jungle Journeys Mobile Safaris"
        description="Contact Jungle Journeys Mobile Safaris in Maun, Botswana. Get safari quotes, ask questions, or plan your adventure. Phone, WhatsApp, email, and enquiry form available."
        keywords="contact jungle journeys, safari enquiry, Maun Botswana contact, safari planning, WhatsApp safari booking"
      />

      {/* Hero Section */}
      <section className="relative py-32 pt-24 overflow-hidden" data-testid="contact-hero">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="Contact Jungle Journeys safari team in Maun, Botswana office"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl lg:text-6xl font-bold font-serif mb-6" data-testid="contact-title">
            Contact Us
          </h1>
          <p className="text-xl lg:text-2xl max-w-4xl mx-auto opacity-90">
            Ready to plan your Botswana safari adventure? Get in touch with our expert team for personalized assistance and professional safari planning.
          </p>
        </div>
      </section>

      {/* Contact Information */}
      <section className="py-20 bg-background" data-testid="contact-info">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Get in Touch</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Multiple ways to reach our team for safari planning, questions, and bookings.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <MapPin className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-3">Office Location</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  {siteConfig.address}
                  <br />
                  Safari Capital of Botswana
                </p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <Phone className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-3">Phone & WhatsApp</h3>
                <a 
                  href={`tel:${siteConfig.phone}`}
                  className="text-primary hover:underline font-medium block mb-1"
                  data-testid="contact-phone-link"
                >
                  {siteConfig.phone}
                </a>
                <p className="text-muted-foreground text-xs">Available 24/7 for emergencies</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-3">Email</h3>
                <a 
                  href={`mailto:${siteConfig.email}`}
                  className="text-primary hover:underline font-medium block mb-1"
                  data-testid="contact-email-link"
                >
                  {siteConfig.email}
                </a>
                <p className="text-muted-foreground text-xs">Response within 24 hours</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow">
              <CardContent className="p-0">
                <Clock className="w-12 h-12 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-bold mb-3">Office Hours</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">
                  Mon - Fri: 8:00 - 17:00
                  <br />
                  Sat: 9:00 - 15:00
                  <br />
                  Sun: By appointment
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Contact Form & Quick Actions */}
      <section className="py-20 bg-muted" data-testid="contact-form-section">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <div>
              <h2 className="text-3xl font-bold font-serif text-foreground mb-6">Send us a Message</h2>
              <p className="text-muted-foreground mb-8">
                Use this form for general inquiries, questions, or to request more information about our safari services.
              </p>

              <Card>
                <CardContent className="p-8">
                  <form onSubmit={handleSubmit} className="space-y-6" data-testid="contact-form">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Full Name *</Label>
                        <Input
                          id="name"
                          value={formData.name}
                          onChange={(e) => handleInputChange('name', e.target.value)}
                          required
                          data-testid="contact-name"
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email Address *</Label>
                        <Input
                          id="email"
                          type="email"
                          value={formData.email}
                          onChange={(e) => handleInputChange('email', e.target.value)}
                          required
                          data-testid="contact-email"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="phone">Phone/WhatsApp</Label>
                        <Input
                          id="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={(e) => handleInputChange('phone', e.target.value)}
                          data-testid="contact-phone"
                        />
                      </div>
                      <div>
                        <Label htmlFor="preferredContact">Preferred Contact Method</Label>
                        <Select value={formData.preferredContact} onValueChange={(value) => handleInputChange('preferredContact', value)}>
                          <SelectTrigger data-testid="contact-preferred">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="email">Email</SelectItem>
                            <SelectItem value="phone">Phone Call</SelectItem>
                            <SelectItem value="whatsapp">WhatsApp</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="subject">Subject</Label>
                      <Input
                        id="subject"
                        value={formData.subject}
                        onChange={(e) => handleInputChange('subject', e.target.value)}
                        placeholder="e.g., Safari Planning Inquiry"
                        data-testid="contact-subject"
                      />
                    </div>

                    <div>
                      <Label htmlFor="message">Message *</Label>
                      <Textarea
                        id="message"
                        rows={6}
                        value={formData.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        placeholder="Tell us about your safari interests, travel dates, group size, or any questions you have..."
                        required
                        data-testid="contact-message"
                      />
                    </div>

                    <Button 
                      type="submit" 
                      className="w-full" 
                      disabled={contactMutation.isPending}
                      data-testid="contact-submit"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      {contactMutation.isPending ? 'Sending...' : 'Send Message'}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>

            {/* Quick Actions */}
            <div>
              <h2 className="text-3xl font-bold font-serif text-foreground mb-6">Quick Actions</h2>
              <p className="text-muted-foreground mb-8">
                Need immediate assistance or ready to start planning? Choose the option that works best for you.
              </p>

              <div className="space-y-6">
                <Card className="p-6 hover:shadow-lg transition-shadow cursor-pointer" onClick={openEnquiryModal} data-testid="quick-enquiry">
                  <CardContent className="p-0">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-2xl">📋</span>
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold mb-2">Safari Planning Form</h3>
                        <p className="text-muted-foreground text-sm mb-3">
                          Complete our detailed safari enquiry form to get a custom quote and itinerary designed for your needs.
                        </p>
                        <Button variant="outline" size="sm">Open Safari Form</Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="p-6 hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                        <MessageCircle className="w-6 h-6 text-green-600" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold mb-2">WhatsApp Chat</h3>
                        <p className="text-muted-foreground text-sm mb-3">
                          Get instant answers to your questions. Our team responds quickly during business hours.
                        </p>
                        <a 
                          href={siteConfig.whatsappUrl}
                          target="_blank" 
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                          data-testid="quick-whatsapp"
                        >
                          Chat on WhatsApp
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="p-6 hover:shadow-lg transition-shadow">
                  <CardContent className="p-0">
                    <div className="flex items-start space-x-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                        <Phone className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold mb-2">Phone Consultation</h3>
                        <p className="text-muted-foreground text-sm mb-3">
                          Speak directly with our safari experts for detailed planning and personalized recommendations.
                        </p>
                        <a 
                          href={`tel:${siteConfig.phone}`}
                          className="inline-flex items-center justify-center bg-primary hover:bg-primary/90 text-primary-foreground px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                          data-testid="quick-phone"
                        >
                          Call {siteConfig.phone}
                        </a>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card className="p-6 bg-accent/10 border-accent">
                  <CardContent className="p-0">
                    <div className="text-center">
                      <span className="text-3xl mb-3 block">🚨</span>
                      <h3 className="text-lg font-bold mb-2 text-accent-foreground">Emergency Contact</h3>
                      <p className="text-muted-foreground text-sm mb-3">
                        For safari emergencies or urgent assistance when traveling with us.
                      </p>
                      <p className="font-bold text-accent-foreground">
                        24/7 Emergency: {siteConfig.phone}
                      </p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Location Map */}
      <section className="py-20 bg-background" data-testid="contact-map">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Visit Our Office</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Located in Maun, the safari capital of Botswana and gateway to the Okavango Delta.
            </p>
          </div>

          <Card className="overflow-hidden">
            <div className="relative bg-muted h-96 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-16 h-16 text-primary mx-auto mb-4" />
                <h3 className="text-xl font-bold mb-2">Maun, Botswana</h3>
                <p className="text-muted-foreground mb-4">Safari Capital & Okavango Gateway</p>
                <p className="text-sm text-muted-foreground max-w-md">
                  Our office is conveniently located in Maun, making it easy to coordinate airport transfers and safari departures. 
                  Contact us for specific directions and meeting arrangements.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </>
  );
}
