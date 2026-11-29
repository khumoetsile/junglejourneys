import { Link } from "wouter";
import { Facebook, Instagram } from "lucide-react";
import JungleJourneysLogo from "./JungleJourneysLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState('');
  const { toast } = useToast();

  const newsletterMutation = useMutation({
    mutationFn: async (email: string) => {
      const response = await apiRequest('POST', '/api/newsletter', { email });
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: "Subscribed!",
        description: "Thank you for subscribing to our newsletter!",
      });
      setEmail('');
    },
    onError: (error: any) => {
      const isAlreadySubscribed = error.message?.includes('already subscribed');
      toast({
        title: isAlreadySubscribed ? "Already Subscribed" : "Error",
        description: isAlreadySubscribed 
          ? "This email is already subscribed to our newsletter." 
          : "Failed to subscribe. Please try again.",
        variant: isAlreadySubscribed ? "default" : "destructive",
      });
    },
  });

  const handleNewsletterSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (email.trim()) {
      newsletterMutation.mutate(email.trim());
    }
  };

  return (
    <footer className="bg-foreground text-white py-16" data-testid="footer">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <JungleJourneysLogo className="w-10 h-10 mr-3" />
              <div>
                <div className="text-lg font-bold text-accent font-serif">JUNGLE JOURNEYS</div>
                <div className="text-xs text-gray-300 italic font-serif">Adventure with Care</div>
              </div>
            </div>
            <p className="text-gray-300 mb-4 text-sm">
              EMT-led mobile safaris across Botswana's premier destinations. Safety, authenticity, and unforgettable experiences.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-300 hover:text-accent transition-colors" target="_blank" rel="noopener" data-testid="facebook-link">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-accent transition-colors" target="_blank" rel="noopener" data-testid="instagram-link">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="text-gray-300 hover:text-accent transition-colors" target="_blank" rel="noopener" data-testid="tiktok-link">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-5.2 1.74 2.89 2.89 0 012.31-4.64 2.93 2.93 0 01.88.13V9.4a6.84 6.84 0 00-.88-.05A6.33 6.33 0 005 20.1a6.34 6.34 0 0010.86-4.43v-7a8.16 8.16 0 004.77 1.52v-3.4a4.85 4.85 0 01-1-.1z"/>
                </svg>
              </a>
            </div>
            <a
              href="https://www.safaribooking.com"
              className="inline-block mt-4 text-xs text-gray-300 hover:text-accent transition-colors"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="safaribooking-link"
            >
              Listed on SafariBooking.com
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-accent">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link href="/about" className="text-gray-300 hover:text-accent transition-colors" data-testid="footer-about">About Us</Link></li>
              <li><Link href="/safaris" className="text-gray-300 hover:text-accent transition-colors" data-testid="footer-safaris">Safari Packages</Link></li>
              <li><Link href="/destinations" className="text-gray-300 hover:text-accent transition-colors" data-testid="footer-destinations">Destinations</Link></li>
              <li><Link href="/safety" className="text-gray-300 hover:text-accent transition-colors" data-testid="footer-safety">Safety & Medical</Link></li>
              <li><Link href="/sustainability" className="text-gray-300 hover:text-accent transition-colors" data-testid="footer-sustainability">Sustainability</Link></li>
              <li><Link href="/gallery" className="text-gray-300 hover:text-accent transition-colors" data-testid="footer-gallery">Gallery</Link></li>
              <li><Link href="/blog" className="text-gray-300 hover:text-accent transition-colors" data-testid="footer-blog">Blog & Guides</Link></li>
              <li><Link href="/faqs" className="text-gray-300 hover:text-accent transition-colors" data-testid="footer-faqs">FAQs</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-accent">Contact Details</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start">
                <svg className="w-4 h-4 text-accent mr-3 mt-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                </svg>
                <div>
                  <p className="text-gray-300">Office Location</p>
                  <p className="text-white">Maun, Botswana</p>
                </div>
              </div>
              <div className="flex items-start">
                <svg className="w-4 h-4 text-accent mr-3 mt-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                </svg>
                <div>
                  <p className="text-gray-300">Phone/WhatsApp</p>
                  <a href="tel:+26776724642" className="text-white hover:text-accent transition-colors" data-testid="footer-phone">+267 76724642</a>
                </div>
              </div>
              <div className="flex items-start">
                <svg className="w-4 h-4 text-accent mr-3 mt-1" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                <div>
                  <p className="text-gray-300">Email</p>
                  <a href="mailto:info@junglejourneys.co.bw" className="text-white hover:text-accent transition-colors" data-testid="footer-email">info@junglejourneys.co.bw</a>
                </div>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-lg font-semibold mb-4 text-accent">Stay Connected</h3>
            <p className="text-gray-300 text-sm mb-4">
              Get safari tips, destination guides, and exclusive offers delivered to your inbox.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="space-y-3" data-testid="newsletter-form">
              <Input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                className="w-full bg-gray-700 text-white border-gray-600 focus:border-accent"
                required
                data-testid="newsletter-email"
              />
              <Button
                type="submit"
                disabled={newsletterMutation.isPending}
                className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                data-testid="newsletter-submit"
              >
                {newsletterMutation.isPending ? 'Subscribing...' : 'Subscribe'}
              </Button>
            </form>
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="border-t border-gray-700 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-300">
            <p>&copy; 2024 Jungle Journeys Mobile Safaris. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <Link href="/privacy" className="hover:text-accent transition-colors" data-testid="footer-privacy">Privacy Policy</Link>
              <Link href="/terms" className="hover:text-accent transition-colors" data-testid="footer-terms">Terms of Service</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
