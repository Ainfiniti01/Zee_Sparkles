import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { Camera, Heart, Share2 } from "lucide-react";

export default function GalleryPage() {
  const galleryItems = [
    {
      id: 1,
      image: "/images/lookbook-1.jpg",
      title: "Elegant Evening Collection",
      category: "Evening Wear",
      description: "Stunning evening dresses for special occasions"
    },
    {
      id: 2,
      image: "/images/lookbook-2.jpg", 
      title: "Golden Hour Jewelry",
      category: "Jewelry",
      description: "Delicate gold pieces that catch the light"
    },
    {
      id: 3,
      image: "/images/lookbook-3.jpg",
      title: "Casual Chic Ensemble",
      category: "Casual Wear",
      description: "Effortless style for everyday elegance"
    },
    {
      id: 4,
      image: "/images/lookbook-4.jpg",
      title: "Signature Fragrance",
      category: "Perfumes",
      description: "Our bestselling scent collection"
    },
    {
      id: 5,
      image: "/images/lookbook-5.jpg",
      title: "Bohemian Rhapsody",
      category: "Accessories",
      description: "Free-spirited accessories and styling"
    },
    {
      id: 6,
      image: "/images/lookbook-6.jpg",
      title: "Minimalist Beauty",
      category: "Clothing",
      description: "Clean lines and sophisticated cuts"
    },
    {
      id: 7,
      image: "/images/lookbook-7.jpg",
      title: "Statement Pieces",
      category: "Jewelry",
      description: "Bold jewelry that makes an impact"
    },
    {
      id: 8,
      image: "/images/lookbook-8.jpg",
      title: "Spring Romance",
      category: "Seasonal",
      description: "Soft pastels and flowing fabrics"
    },
    {
      id: 9,
      image: "/images/lookbook-9.jpg",
      title: "Power Dressing",
      category: "Professional",
      description: "Confident looks for the modern woman"
    }
  ];

  const categories = ["All", "Evening Wear", "Jewelry", "Casual Wear", "Perfumes", "Accessories", "Clothing", "Seasonal", "Professional"];

  return (
    <div className="min-h-screen bg-white dark:bg-[#121212]">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-16 md:py-24 px-6 bg-[#FAFAFA] dark:bg-[#0F0F0F]">
          <div className="max-w-6xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <Camera className="w-8 h-8 text-[#FFD700]" />
              <h1
                className="text-black dark:text-white font-bold"
                style={{
                  fontSize: "clamp(36px, 5vw, 56px)",
                  fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                Lookbook
              </h1>
            </div>
            
            <p
              className="text-[#7B7B7B] dark:text-[#A0A0A0] text-lg max-w-2xl mx-auto"
              style={{
                fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              Discover our latest collections through stunning photography. Get inspired by our curated fashion stories and styling ideas.
            </p>
          </div>
        </section>

        {/* Filter Tabs */}
        <section className="py-8 px-6 bg-white dark:bg-[#121212] border-b border-[#E9EBF0] dark:border-[#333333]">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category, index) => (
                <button
                  key={index}
                  className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                    index === 0 
                      ? 'bg-[#FFD700] text-black' 
                      : 'bg-[#F5F5F7] dark:bg-[#2A2A2A] text-[#7B7B7B] dark:text-[#A0A0A0] hover:bg-[#FFD700] hover:text-black'
                  }`}
                  style={{
                    fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Gallery Grid */}
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {galleryItems.map((item, index) => (
                <div
                  key={item.id}
                  className="group relative overflow-hidden rounded-2xl bg-[#F5F5F7] dark:bg-[#2A2A2A] transition-all duration-500 hover:scale-105 hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)]"
                  style={{
                    aspectRatio: index % 3 === 1 ? '3/4' : '4/5'
                  }}
                >
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="flex items-center justify-between mb-3">
                        <span
                          className="px-3 py-1 bg-[#FFD700] text-black text-sm font-medium rounded-full"
                          style={{
                            fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                          }}
                        >
                          {item.category}
                        </span>
                        
                        <div className="flex items-center gap-3">
                          <button className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors">
                            <Heart className="w-4 h-4 text-white" />
                          </button>
                          <button className="p-2 bg-white/20 backdrop-blur-sm rounded-full hover:bg-white/30 transition-colors">
                            <Share2 className="w-4 h-4 text-white" />
                          </button>
                        </div>
                      </div>
                      
                      <h3
                        className="text-white font-semibold text-lg mb-2"
                        style={{
                          fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                        }}
                      >
                        {item.title}
                      </h3>
                      
                      <p
                        className="text-white/80 text-sm"
                        style={{
                          fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                        }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 md:py-24 px-6 bg-[#FFD700] bg-opacity-10 dark:bg-[#FFD700] dark:bg-opacity-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2
              className="text-black dark:text-white font-bold mb-6"
              style={{
                fontSize: "clamp(28px, 4vw, 42px)",
                fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              Inspired by Our Style?
            </h2>
            <p
              className="text-[#7B7B7B] dark:text-[#A0A0A0] text-lg mb-8 max-w-2xl mx-auto"
              style={{
                fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              Shop the looks you love and make them your own. Discover our complete collection.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/products"
                className="bg-[#FFD700] hover:bg-[#FFA500] text-black font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105"
                style={{
                  fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                Shop Collection
              </a>
              <a
                href="/contact"
                className="bg-black dark:bg-white text-white dark:text-black font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105"
                style={{
                  fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                Custom Styling
              </a>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}