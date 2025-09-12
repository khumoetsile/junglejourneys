import { useState } from "react";
import { Link } from "wouter";
import { Menu, X, ChevronDown } from "lucide-react";
import JungleJourneysLogo from "./JungleJourneysLogo";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const whatsappUrl = "https://wa.me/26776986450?text=Hi%20Jungle%20Journeys,%20I'd%20like%20to%20plan%20a%20safari.";

  const openEnquiryModal = () => {
    const event = new CustomEvent('openEnquiryModal');
    window.dispatchEvent(event);
  };

  const safariMenuItems = [
    { title: "Budget Mobile Safaris", href: "/safaris/budget", description: "Affordable adventures with dome tents and shared facilities" },
    { title: "Custom Safaris", href: "/safaris/custom", description: "Tailor-made itineraries for families, couples, and groups" },
    { title: "Day Trips & Short Excursions", href: "/safaris/day-trips", description: "Perfect for locals or time-limited visitors" },
    { title: "Corporate & Group Safaris", href: "/safaris/corporate", description: "Team-building with safety briefings and logistics" },
  ];

  const destinationMenuItems = [
    { title: "Okavango Delta", href: "/destinations/okavango-delta", description: "UNESCO World Heritage Site waterways" },
    { title: "Chobe National Park", href: "/destinations/chobe", description: "Africa's largest elephant population" },
    { title: "Moremi Game Reserve", href: "/destinations/moremi", description: "The predator capital of Botswana" },
    { title: "Khwai Concession", href: "/destinations/khwai", description: "Community-run with excellent sightings" },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-md border-b border-border" data-testid="main-navigation">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center space-x-3" data-testid="logo-link">
            <JungleJourneysLogo className="w-10 h-10 lg:w-12 lg:h-12" />
            <div>
              <div className="text-lg lg:text-xl font-bold text-primary font-serif tracking-wide">JUNGLE JOURNEYS</div>
              <div className="text-xs lg:text-sm text-muted-foreground italic font-serif -mt-1">Your Adventure awaits</div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            <NavigationMenu>
              <NavigationMenuList>
                <NavigationMenuItem>
                  <Link href="/" className="text-foreground hover:text-primary transition-colors font-medium px-3 py-2" data-testid="nav-home">
                    Home
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/about" className="text-foreground hover:text-primary transition-colors font-medium px-3 py-2" data-testid="nav-about">
                    About
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-foreground hover:text-primary transition-colors font-medium" data-testid="nav-safaris">
                    Safaris
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-[600px] gap-3 p-6">
                      {safariMenuItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="group grid h-auto w-full items-center justify-start gap-1 rounded-md bg-background p-4 text-sm font-medium hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50"
                          data-testid={`nav-${item.href.split('/').pop()}`}
                        >
                          <div className="text-sm font-medium leading-none group-hover:underline">
                            {item.title}
                          </div>
                          <div className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            {item.description}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <NavigationMenuTrigger className="text-foreground hover:text-primary transition-colors font-medium" data-testid="nav-destinations">
                    Destinations
                  </NavigationMenuTrigger>
                  <NavigationMenuContent>
                    <div className="grid w-[600px] gap-3 p-6">
                      {destinationMenuItems.map((item) => (
                        <Link
                          key={item.href}
                          href={item.href}
                          className="group grid h-auto w-full items-center justify-start gap-1 rounded-md bg-background p-4 text-sm font-medium hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground focus:outline-none disabled:pointer-events-none disabled:opacity-50"
                          data-testid={`nav-${item.href.split('/').pop()}`}
                        >
                          <div className="text-sm font-medium leading-none group-hover:underline">
                            {item.title}
                          </div>
                          <div className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                            {item.description}
                          </div>
                        </Link>
                      ))}
                    </div>
                  </NavigationMenuContent>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/packages" className="text-foreground hover:text-primary transition-colors font-medium px-3 py-2" data-testid="nav-packages">
                    Packages
                  </Link>
                </NavigationMenuItem>
                <NavigationMenuItem>
                  <Link href="/contact" className="text-foreground hover:text-primary transition-colors font-medium px-3 py-2" data-testid="nav-contact">
                    Contact
                  </Link>
                </NavigationMenuItem>
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center space-x-4">
            <a
              href={whatsappUrl}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition-colors flex items-center space-x-2"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="whatsapp-button"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.690"/>
              </svg>
              <span>WhatsApp</span>
            </a>
            <Button 
              onClick={openEnquiryModal}
              className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-2 rounded-lg font-medium transition-colors"
              data-testid="plan-safari-button"
            >
              Plan Your Safari
            </Button>
          </div>

          {/* Mobile menu button */}
          <Sheet open={isOpen} onOpenChange={setIsOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="lg:hidden" data-testid="mobile-menu-button">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col space-y-4 mt-8">
                <Link href="/" onClick={() => setIsOpen(false)} className="text-foreground hover:text-primary transition-colors font-medium" data-testid="mobile-nav-home">
                  Home
                </Link>
                <Link href="/about" onClick={() => setIsOpen(false)} className="text-foreground hover:text-primary transition-colors font-medium" data-testid="mobile-nav-about">
                  About
                </Link>
                <Link href="/safaris" onClick={() => setIsOpen(false)} className="text-foreground hover:text-primary transition-colors font-medium" data-testid="mobile-nav-safaris">
                  Safaris
                </Link>
                <div className="pl-4 space-y-2">
                  {safariMenuItems.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      onClick={() => setIsOpen(false)}
                      className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                      data-testid={`mobile-nav-${item.href.split('/').pop()}`}
                    >
                      {item.title}
                    </Link>
                  ))}
                </div>
                <Link href="/destinations" onClick={() => setIsOpen(false)} className="text-foreground hover:text-primary transition-colors font-medium" data-testid="mobile-nav-destinations">
                  Destinations
                </Link>
                <Link href="/packages" onClick={() => setIsOpen(false)} className="text-foreground hover:text-primary transition-colors font-medium" data-testid="mobile-nav-packages">
                  Packages
                </Link>
                <Link href="/contact" onClick={() => setIsOpen(false)} className="text-foreground hover:text-primary transition-colors font-medium" data-testid="mobile-nav-contact">
                  Contact
                </Link>
                <div className="flex flex-col space-y-3 pt-4 border-t border-border">
                  <a
                    href={whatsappUrl}
                    className="bg-green-600 hover:bg-green-700 text-white px-4 py-3 rounded-lg transition-colors flex items-center justify-center space-x-2"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-testid="mobile-whatsapp-button"
                  >
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.890-5.335 11.893-11.893A11.821 11.821 0 0020.885 3.690"/>
                    </svg>
                    <span>WhatsApp Us</span>
                  </a>
                  <Button 
                    onClick={() => {
                      setIsOpen(false);
                      openEnquiryModal();
                    }}
                    className="bg-primary hover:bg-primary/90 text-primary-foreground px-6 py-3 rounded-lg font-medium transition-colors"
                    data-testid="mobile-plan-safari-button"
                  >
                    Plan Your Safari
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </nav>
  );
}
