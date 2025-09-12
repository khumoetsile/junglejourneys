import { Link } from "wouter";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { AlertCircle, Home, MapPin } from "lucide-react";
import SEO from "@/lib/seo";

export default function NotFound() {
  const openEnquiryModal = () => {
    const event = new CustomEvent('openEnquiryModal');
    window.dispatchEvent(event);
  };

  return (
    <>
      <SEO 
        title="Page Not Found | Jungle Journeys Mobile Safaris"
        description="The page you're looking for doesn't exist. Explore our safari packages and destinations or plan your Botswana adventure."
        noIndex={true}
      />

      <div className="min-h-screen w-full flex items-center justify-center bg-background pt-20" data-testid="not-found-page">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="w-full max-w-2xl mx-auto">
            <CardContent className="pt-8 pb-8 text-center">
              <div className="flex justify-center mb-6">
                <AlertCircle className="h-24 w-24 text-accent" />
              </div>
              
              <h1 className="text-4xl font-bold font-serif text-foreground mb-4">Adventure Not Found</h1>
              
              <p className="text-xl text-muted-foreground mb-8">
                It looks like you've wandered off the safari trail. Don't worry – let's get you back to exploring Botswana's incredible wilderness.
              </p>

              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                <Button asChild variant="outline" className="w-full" data-testid="button-home">
                  <Link href="/">
                    <Home className="w-4 h-4 mr-2" />
                    Return Home
                  </Link>
                </Button>
                <Button asChild variant="outline" className="w-full" data-testid="button-destinations">
                  <Link href="/destinations">
                    <MapPin className="w-4 h-4 mr-2" />
                    Explore Destinations
                  </Link>
                </Button>
              </div>

              <Button 
                onClick={openEnquiryModal}
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-3 text-lg font-medium"
                data-testid="button-plan-safari"
              >
                Plan Your Safari
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
}
