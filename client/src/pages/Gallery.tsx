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
    { id: "activities", label: "Safari Experiences" }
  ];

  const galleryImages = [
    {
      id: 1,
      src: "/images/hippo-sunset.jpg",
      alt: "Hippopotamus crossing a calm Botswana waterway at sunset",
      title: "Hippo at Sunset",
      location: "Botswana",
      date: "Jungle Journeys collection",
      category: "wildlife",
      description: "A hippopotamus moves through still water as the Botswana sky turns pink at sunset."
    },
    {
      id: 2,
      src: "/images/okavango-aerial.jpg",
      alt: "Aerial view of the Okavango Delta beneath a safari aircraft wing",
      title: "Delta from Above",
      location: "Okavango Delta",
      date: "Jungle Journeys collection",
      category: "landscapes",
      description: "The Okavango Delta's winding channels and islands seen from a scenic flight."
    },
    {
      id: 3,
      src: "/images/giraffe.jpg",
      alt: "Giraffe standing among trees in the Botswana bush",
      title: "Towering Giraffe",
      location: "Botswana",
      date: "Jungle Journeys collection",
      category: "wildlife",
      description: "A giraffe pauses among acacia woodland during a daytime wildlife drive."
    },
    {
      id: 4,
      src: "/images/lion-cubs.jpg",
      alt: "Young lion cubs resting together in dappled shade",
      title: "Lion Cubs at Rest",
      location: "Botswana",
      date: "Jungle Journeys collection",
      category: "wildlife",
      description: "Curious young cubs shelter with their pride in the cool shade."
    },
    {
      id: 5,
      src: "/images/elephant-encounter.jpg",
      alt: "Safari guest watching elephants in a green Botswana floodplain",
      title: "An Elephant Encounter",
      location: "Botswana",
      date: "Jungle Journeys collection",
      category: "activities",
      description: "A guest takes in a close but respectful elephant sighting during a guided safari."
    },
    {
      id: 6,
      src: "/images/cheetah-family.jpg",
      alt: "Adult cheetah resting in grass with a young cub",
      title: "Cheetah Family",
      location: "Botswana",
      date: "Jungle Journeys collection",
      category: "wildlife",
      description: "A cheetah and cub pause together in open grassland."
    },
    {
      id: 7,
      src: "/images/lioness-cub.jpg",
      alt: "Lioness gently carrying her cub through tall grass",
      title: "A Mother's Care",
      location: "Botswana",
      date: "Jungle Journeys collection",
      category: "wildlife",
      description: "A lioness carefully carries her cub to safety through the grass."
    },
    {
      id: 8,
      src: "/images/impalas-waterhole.jpg",
      alt: "Herd of impalas gathered beside a reflective waterhole",
      title: "Waterhole Gathering",
      location: "Botswana",
      date: "Jungle Journeys collection",
      category: "wildlife",
      description: "A herd of impalas gathers at the water's edge, mirrored in the calm surface."
    },
    {
      id: 9,
      src: "/images/lion-cub-closeup.jpg",
      alt: "Close portrait of a lion cub resting on an adult lion",
      title: "Curious Cub",
      location: "Botswana",
      date: "Jungle Journeys collection",
      category: "wildlife",
      description: "A young lion peers toward the camera while resting with the pride."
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
            src="/images/cheetah-family.jpg"
            alt="Cheetah and cub photographed on safari in Botswana"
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
