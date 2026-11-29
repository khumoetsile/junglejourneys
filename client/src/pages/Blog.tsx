import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import SEO from "@/lib/seo";
import { blogPosts } from "@/data/content";
import { ArrowRight, Calendar, Clock, User, Tag, PawPrint, Camera, Backpack, HeartPulse } from "lucide-react";

export default function Blog() {
  const openEnquiryModal = () => {
    const event = new CustomEvent('openEnquiryModal');
    window.dispatchEvent(event);
  };

  const categories = [
    { id: "all", label: "All Posts", count: blogPosts.length },
    { id: "travel-planning", label: "Travel Planning", count: 2 },
    { id: "destinations", label: "Destinations", count: 1 },
    { id: "safety", label: "Safety & Medical", count: 1 },
    { id: "photography", label: "Photography", count: 1 },
    { id: "conservation", label: "Conservation", count: 1 }
  ];

  const featuredPost = blogPosts[0];
  const recentPosts = blogPosts.slice(1);

  return (
    <>
      <SEO 
        title="Safari Blog & Guides | Jungle Journeys Mobile Safaris"
        description="Expert safari advice, destination guides, and travel tips for Botswana. Learn about wildlife, photography, safety, and conservation from our experienced guides."
        keywords="safari blog, Botswana travel guides, wildlife photography tips, safari safety, travel planning, conservation articles"
      />

      {/* Hero Section */}
      <section className="relative py-32 pt-24 overflow-hidden" data-testid="blog-hero">
        <div className="absolute inset-0 z-0">
          <img 
            src="/images/cheetah-family.jpg"
            alt="Adult cheetah resting in Botswana grassland with a young cub"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl lg:text-6xl font-bold font-serif mb-6" data-testid="blog-title">
            Safari Blog & Guides
          </h1>
          <p className="text-xl lg:text-2xl max-w-4xl mx-auto opacity-90">
            Expert insights, travel tips, and destination guides from our experienced safari team to help you plan the perfect Botswana adventure.
          </p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20 bg-background" data-testid="featured-post">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Featured Article</h2>
          </div>

          <Card className="overflow-hidden hover:shadow-xl transition-shadow duration-300 max-w-4xl mx-auto" data-testid="featured-article">
            <div className="grid md:grid-cols-2 gap-0">
              <img 
                src={featuredPost.image}
                alt={featuredPost.title}
                className="w-full h-64 md:h-full object-cover"
              />
              <CardContent className="p-8">
                <div className="flex items-center text-sm text-muted-foreground mb-4">
                  <Calendar className="w-4 h-4 mr-2" />
                  <span className="mr-4">{new Date(featuredPost.publishDate).toLocaleDateString()}</span>
                  <Clock className="w-4 h-4 mr-2" />
                  <span>{featuredPost.readTime}</span>
                </div>
                
                <h3 className="text-2xl font-bold font-serif text-foreground mb-4">{featuredPost.title}</h3>
                <p className="text-muted-foreground mb-6 leading-relaxed">{featuredPost.excerpt}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <User className="w-4 h-4 mr-2" />
                    <span>{featuredPost.author}</span>
                  </div>
                  <Button variant="outline" className="group" data-testid="read-featured">
                    Read Article
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </div>
              </CardContent>
            </div>
          </Card>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12 bg-muted" data-testid="blog-categories">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold font-serif text-foreground mb-4">Browse by Category</h3>
            <p className="text-muted-foreground">Find articles that match your interests</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant="outline"
                className="px-6 py-2"
                data-testid={`category-${category.id}`}
              >
                {category.label} ({category.count})
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Posts */}
      <section className="py-20 bg-background" data-testid="recent-posts">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Recent Articles</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Stay updated with the latest safari tips, destination insights, and travel advice from our expert team.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {recentPosts.map((post, index) => (
              <Card key={post.id} className="overflow-hidden hover:shadow-xl transition-shadow duration-300 group" data-testid={`blog-post-${post.id}`}>
                <img 
                  src={post.image}
                  alt={post.title}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <CardContent className="p-6">
                  <div className="flex items-center text-xs text-muted-foreground mb-3">
                    <Calendar className="w-3 h-3 mr-1" />
                    <span className="mr-3">{new Date(post.publishDate).toLocaleDateString()}</span>
                    <Clock className="w-3 h-3 mr-1" />
                    <span>{post.readTime}</span>
                  </div>
                  
                  <h3 className="text-lg font-bold font-serif text-foreground mb-3 group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm mb-4 leading-relaxed line-clamp-3">
                    {post.excerpt}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex items-center text-xs text-muted-foreground">
                      <User className="w-3 h-3 mr-1" />
                      <span>{post.author}</span>
                    </div>
                    <div className="flex flex-wrap gap-1">
                      {post.tags.slice(0, 2).map((tag, tagIndex) => (
                        <span key={tagIndex} className="inline-flex items-center text-xs bg-accent/20 text-accent-foreground px-2 py-1 rounded">
                          <Tag className="w-3 h-3 mr-1" />
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <Button variant="ghost" className="w-full mt-4 group" data-testid={`read-post-${post.id}`}>
                    Read More
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Signup */}
      <section className="py-20 bg-muted" data-testid="blog-newsletter">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center">
            <h2 className="text-3xl font-bold font-serif text-foreground mb-6">Stay Informed</h2>
            <p className="text-xl text-muted-foreground mb-8">
              Subscribe to receive our latest safari guides, destination updates, and travel tips directly in your inbox.
            </p>
            
            <Card className="p-8">
              <CardContent className="p-0">
                <form className="space-y-4" data-testid="newsletter-signup">
                  <div className="flex flex-col sm:flex-row gap-4">
                    <input
                      type="email"
                      placeholder="Your email address"
                      className="flex-1 px-4 py-3 border border-border rounded-lg focus:ring-2 focus:ring-ring focus:border-transparent bg-background"
                      required
                      data-testid="newsletter-email-input"
                    />
                    <Button type="submit" className="px-8 py-3" data-testid="newsletter-subscribe">
                      Subscribe
                    </Button>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    We respect your privacy. Unsubscribe at any time.
                  </p>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Popular Topics */}
      <section className="py-20 bg-background" data-testid="popular-topics">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold font-serif text-foreground mb-6">Popular Topics</h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Quick access to our most sought-after safari information and travel guides.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="text-center p-6 hover:shadow-lg transition-shadow cursor-pointer" data-testid="topic-wildlife">
              <CardContent className="p-0">
                <PawPrint className="w-9 h-9 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-2">Wildlife Viewing</h3>
                <p className="text-sm text-muted-foreground">Best times and locations for incredible wildlife encounters</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow cursor-pointer" data-testid="topic-photography">
              <CardContent className="p-0">
                <Camera className="w-9 h-9 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-2">Photography Tips</h3>
                <p className="text-sm text-muted-foreground">Capture stunning safari photos with expert techniques</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow cursor-pointer" data-testid="topic-packing">
              <CardContent className="p-0">
                <Backpack className="w-9 h-9 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-2">Packing Guides</h3>
                <p className="text-sm text-muted-foreground">Essential items and smart packing strategies for mobile safaris</p>
              </CardContent>
            </Card>

            <Card className="text-center p-6 hover:shadow-lg transition-shadow cursor-pointer" data-testid="topic-safety">
              <CardContent className="p-0">
                <HeartPulse className="w-9 h-9 mb-4 mx-auto text-primary" />
                <h3 className="text-lg font-bold mb-2">Safety & Health</h3>
                <p className="text-sm text-muted-foreground">Medical preparations and safety protocols for wilderness travel</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-20 safari-gradient text-white" data-testid="blog-cta">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold font-serif mb-6">Ready to Experience It Yourself?</h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto opacity-90">
            Reading about safaris is just the beginning. Let us help you plan the real adventure based on everything you've learned from our guides.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={openEnquiryModal}
              className="bg-white hover:bg-gray-100 text-primary px-8 py-4 text-lg font-semibold"
              data-testid="blog-plan-safari"
            >
              Plan Your Safari
            </Button>
            <Button asChild variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary px-8 py-4 text-lg font-semibold">
              <Link href="/contact" data-testid="blog-contact">Ask Questions</Link>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
