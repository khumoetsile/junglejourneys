import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import SEO from "@/lib/seo";
import { X, ChevronLeft, ChevronRight, MapPin, Calendar } from "lucide-react";

export default function Gallery() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>("all");

  const openEnquiryModal = () => {
    const event = new CustomEvent('openEnquiryModal');
    window.dispatchEvent(event);
  };

  const categories = [
    { id: "all", label: "All Photos" },
    { id: "wildlife", label: "Wildlife" },
    { id: "landscapes", label: "Landscapes" },
    { id: "camps", label: "Mobile Camps" },
    { id: "culture", label: "Culture" },
    { id: "activities", label: "Activities" }
  ];

  const galleryImages = [
    {
      id: 1,
      src: "https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Large elephant herd at Chobe River during golden hour",
      title: "Elephant Gathering",
      location: "Chobe National Park",
      date: "June 2024",
      category: "wildlife",
      description: "Over 200 elephants gathered at the Chobe River during the dry season, creating one of Africa's most spectacular wildlife scenes."
    },
    {
      id: 2,
      src: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Sunset over Okavango Delta waterways and islands",
      title: "Delta Sunset",
      location: "Okavango Delta",
      date: "May 2024",
      category: "landscapes",
      description: "The pristine waterways of the Okavango Delta create mirror-like reflections during the perfect golden hour lighting."
    },
    {
      id: 3,
      src: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Pride of lions resting in Moremi Game Reserve",
      title: "Lion Pride",
      location: "Moremi Game Reserve",
      date: "July 2024",
      category: "wildlife",
      description: "A pride of 12 lions including cubs resting in the shade during the heat of the day in Moremi, Botswana's predator capital."
    },
    {
      id: 4,
      src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Mobile safari camp setup with dome tents in wilderness",
      title: "Mobile Camp",
      location: "Khwai Concession",
      date: "August 2024",
      category: "camps",
      description: "Our comfortable mobile camp setup featuring dome tents and shared facilities in the heart of the African wilderness."
    },
    {
      id: 5,
      src: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Traditional mokoro boats navigating Okavango Delta channels",
      title: "Mokoro Journey",
      location: "Okavango Delta",
      date: "September 2024",
      category: "activities",
      description: "Traditional dugout canoes (mokoro) provide silent passage through the crystal-clear waters of the Okavango Delta."
    },
    {
      id: 6,
      src: "https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "San people demonstrating traditional tracking skills",
      title: "Cultural Exchange",
      location: "Central Kalahari",
      date: "April 2024",
      category: "culture",
      description: "Learning traditional tracking and survival skills from the San people, keepers of ancient knowledge in the Kalahari Desert."
    },
    {
      id: 7,
      src: "https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Zebra migration across Makgadikgadi Pans",
      title: "Great Migration",
      location: "Makgadikgadi Pans",
      date: "February 2024",
      category: "wildlife",
      description: "Thousands of zebra and wildebeest cross the flooded Makgadikgadi Pans during Africa's second-largest migration."
    },
    {
      id: 8,
      src: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Starry night sky over Kalahari Desert campfire",
      title: "Kalahari Stars",
      location: "Central Kalahari",
      date: "March 2024",
      category: "landscapes",
      description: "The Kalahari Desert offers some of the world's darkest skies, perfect for stargazing around the evening campfire."
    },
    {
      id: 9,
      src: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Leopard in tree during afternoon game drive",
      title: "Leopard Sighting",
      location: "Moremi Game Reserve",
      date: "June 2024",
      category: "wildlife",
      description: "A magnificent leopard resting in a sausage tree, demonstrating the incredible predator viewing opportunities in Moremi."
    },
    {
      id: 10,
      src: "https://images.unsplash.com/photo-1578662996442-48f60103fc96?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Bush dinner setup under African stars",
      title: "Bush Dining",
      location: "Okavango Delta",
      date: "May 2024",
      category: "activities",
      description: "Dining under the African stars with traditional bush cuisine prepared by our expert camp chefs."
    },
    {
      id: 11,
      src: "https://images.unsplash.com/photo-1551969014-7d2c4cddf0b6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Wild dogs hunting in pack formation",
      title: "Wild Dog Pack",
      location: "Khwai Concession",
      date: "July 2024",
      category: "wildlife",
      description: "A pack of African wild dogs, one of Africa's most endangered predators, showcasing their incredible teamwork and hunting skills."
    },
    {
      id: 12,
      src: "https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
      alt: "Aerial view of Okavango Delta from scenic flight",
      title: "Delta from Above",
      location: "Okavango Delta",
      date: "August 2024",
      category: "landscapes",
      description: "The intricate waterways and islands of the Okavango Delta revealed from a scenic flight perspective."
    }
  ];

  const filteredImages = selectedCategory === "all" 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const openLightbox = (index: number) => {
    setSelectedImage(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const goToPrevious = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage > 0 ? selectedImage - 1 : filteredImages.length - 1);
    }
  };

  const goToNext = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage < filteredImages.length - 1 ? selectedImage + 1 : 0);
    }
  };

  return (
    <>
      <SEO 
        title="Safari Gallery | Jungle Journeys Mobile Safaris"
        description="Stunning photos from our Botswana mobile safaris. Wildlife, landscapes, camps, and cultural experiences captured by our guests and guides."
        keywords="safari photos, Botswana wildlife photography, Okavango Delta images, safari gallery, mobile camp photos"
      />

      {/* Hero Section */}
      <section className="relative py-32 pt-24 overflow-hidden" data-testid="gallery-hero">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
            alt="Wildlife photography on safari in Botswana"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
          <h1 className="text-4xl lg:text-6xl font-bold font-serif mb-6" data-testid="gallery-title">
            Safari Gallery
          </h1>
          <p className="text-xl lg:text-2xl max-w-4xl mx-auto opacity-90">
            Stunning moments captured from our Botswana mobile safaris - wildlife encounters, breathtaking landscapes, and authentic cultural experiences.
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-background" data-testid="gallery-filters">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((category) => (
              <Button
                key={category.id}
                variant={selectedCategory === category.id ? "default" : "outline"}
                onClick={() => setSelectedCategory(category.id)}
                className="px-6 py-2"
                data-testid={`filter-${category.id}`}
              >
                {category.label}
              </Button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="pb-20 bg-background" data-testid="gallery-grid">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((image, index) => (
              <Card 
                key={image.id} 
                className="overflow-hidden cursor-pointer hover:shadow-xl transition-shadow duration-300 group"
                onClick={() => openLightbox(index)}
                data-testid={`gallery-image-${image.id}`}
              >
                <div className="relative overflow-hidden">
                  <img 
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300"></div>
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4">
                    <h3 className="text-white font-bold text-sm mb-1">{image.title}</h3>
                    <div className="flex items-center text-xs text-gray-200">
                      <MapPin className="w-3 h-3 mr-1" />
                      <span>{image.location}</span>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <Dialog open={selectedImage !== null} onOpenChange={closeLightbox}>
        <DialogContent className="max-w-5xl w-full p-0 bg-black" data-testid="lightbox-modal">
          {selectedImage !== null && (
            <div className="relative">
              <button
                onClick={closeLightbox}
                className="absolute top-4 right-4 z-10 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition-colors"
                data-testid="lightbox-close"
              >
                <X className="w-6 h-6" />
              </button>
              
              <button
                onClick={goToPrevious}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition-colors"
                data-testid="lightbox-previous"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              
              <button
                onClick={goToNext}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 z-10 bg-black/50 text-white rounded-full p-2 hover:bg-black/70 transition-colors"
                data-testid="lightbox-next"
              >
                <ChevronRight className="w-6 h-6" />
              </button>

              <img 
                src={filteredImages[selectedImage].src}
                alt={filteredImages[selectedImage].alt}
                className="w-full h-auto max-h-[80vh] object-contain"
              />
              
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
                <h3 className="text-xl font-bold mb-2">{filteredImages[selectedImage].title}</h3>
                <div className="flex items-center text-sm text-gray-300 mb-2">
                  <MapPin className="w-4 h-4 mr-2" />
                  <span className="mr-4">{filteredImages[selectedImage].location}</span>
                  <Calendar className="w-4 h-4 mr-2" />
                  <span>{filteredImages[selectedImage].date}</span>
                </div>
                <p className="text-sm text-gray-300 leading-relaxed">{filteredImages[selectedImage].description}</p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Call to Action */}
      <section className="py-20 safari-gradient text-white" data-testid="gallery-cta">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl lg:text-4xl font-bold font-serif mb-6">Create Your Own Safari Memories</h2>
          <p className="text-xl mb-10 max-w-3xl mx-auto opacity-90">
            These images represent just a glimpse of the incredible experiences waiting for you on a Jungle Journeys safari. Your adventure photos could be next in our gallery.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button 
              onClick={openEnquiryModal}
              className="bg-white hover:bg-gray-100 text-primary px-8 py-4 text-lg font-semibold"
              data-testid="gallery-plan-safari"
            >
              Plan Your Safari
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
