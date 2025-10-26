import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { Calendar, Clock, Tag, ArrowRight } from "lucide-react";

export default function BlogPage() {
  const blogPosts = [
    {
      id: 1,
      title: "10 Latest Fashion Trends for 2025",
      excerpt: "Discover the hottest fashion trends that are defining 2025. From bold colors to minimalist designs, here's what's in this year.",
      category: "Fashion Trends",
      date: "August 15, 2025",
      readTime: "5 min read",
      image: "/images/blog-trends-2025.jpg",
      featured: true
    },
    {
      id: 2,
      title: "How to Style Jewelry with Any Outfit",
      excerpt: "Master the art of jewelry styling with our expert tips. Learn how to mix metals, layer necklaces, and choose the perfect pieces for every occasion.",
      category: "Styling Tips",
      date: "August 10, 2025",
      readTime: "7 min read",
      image: "/images/blog-jewelry-styling.jpg",
      featured: false
    },
    {
      id: 3,
      title: "The Art of Perfume Layering",
      excerpt: "Create your signature scent by mastering the technique of perfume layering. Discover which fragrances work together and how to apply them correctly.",
      category: "Beauty Tips",
      date: "August 5, 2025",
      readTime: "6 min read",
      image: "/images/blog-perfume-layering.jpg",
      featured: false
    },
    {
      id: 4,
      title: "Building a Capsule Wardrobe: Essentials Guide",
      excerpt: "Learn how to create a versatile capsule wardrobe with timeless pieces that work for every season and occasion.",
      category: "Wardrobe Tips",
      date: "July 30, 2025",
      readTime: "8 min read",
      image: "/images/blog-capsule-wardrobe.jpg",
      featured: false
    },
    {
      id: 5,
      title: "Seasonal Color Palettes: What Works Best",
      excerpt: "Discover which colors complement your skin tone and how to incorporate seasonal trends into your personal style.",
      category: "Color Guide",
      date: "July 25, 2025",
      readTime: "5 min read",
      image: "/images/blog-color-palettes.jpg",
      featured: false
    },
    {
      id: 6,
      title: "Custom Tailoring: Why It's Worth the Investment",
      excerpt: "Explore the benefits of custom tailoring and how perfectly fitted clothing can transform your wardrobe and confidence.",
      category: "Fashion Guide",
      date: "July 20, 2025",
      readTime: "6 min read",
      image: "/images/blog-custom-tailoring.jpg",
      featured: false
    }
  ];

  const categories = ["All", "Fashion Trends", "Styling Tips", "Beauty Tips", "Wardrobe Tips", "Color Guide", "Fashion Guide"];
  const featuredPost = blogPosts.find(post => post.featured);
  const regularPosts = blogPosts.filter(post => !post.featured);

  return (
    <div className="min-h-screen bg-white dark:bg-[#121212]">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-16 md:py-24 px-6 bg-[#FAFAFA] dark:bg-[#0F0F0F]">
          <div className="max-w-6xl mx-auto text-center">
            <h1
              className="text-black dark:text-white font-bold mb-6"
              style={{
                fontSize: "clamp(36px, 5vw, 56px)",
                fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              Style Blog
            </h1>
            
            <p
              className="text-[#7B7B7B] dark:text-[#A0A0A0] text-lg max-w-2xl mx-auto"
              style={{
                fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              Discover the latest fashion trends, styling tips, and beauty secrets from our expert team. Elevate your style with insider knowledge.
            </p>
          </div>
        </section>

        {/* Featured Post */}
        {featuredPost && (
          <section className="py-16 px-6">
            <div className="max-w-6xl mx-auto">
              <div className="mb-8">
                <span
                  className="text-[#FFD700] font-semibold text-sm uppercase tracking-wider"
                  style={{
                    fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  Featured Post
                </span>
              </div>
              
              <div className="bg-white dark:bg-[#1E1E1E] rounded-3xl overflow-hidden border border-[#E9EBF0] dark:border-[#333333] shadow-[0_8px_24px_rgba(0,0,0,0.12)] dark:shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)] dark:hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)] transition-all duration-300">
                <div className="grid grid-cols-1 lg:grid-cols-2">
                  <div className="aspect-[4/3] lg:aspect-auto">
                    <img
                      src={featuredPost.image}
                      alt={featuredPost.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="p-8 lg:p-12 flex flex-col justify-center">
                    <div className="flex items-center gap-4 mb-4">
                      <span
                        className="px-3 py-1 bg-[#FFD700] text-black text-sm font-medium rounded-full"
                        style={{
                          fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                        }}
                      >
                        {featuredPost.category}
                      </span>
                      
                      <div className="flex items-center gap-4 text-[#7B7B7B] dark:text-[#A0A0A0] text-sm">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-4 h-4" />
                          {featuredPost.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" />
                          {featuredPost.readTime}
                        </span>
                      </div>
                    </div>
                    
                    <h2
                      className="text-black dark:text-white font-bold mb-4 text-2xl lg:text-3xl"
                      style={{
                        fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                      }}
                    >
                      {featuredPost.title}
                    </h2>
                    
                    <p
                      className="text-[#7B7B7B] dark:text-[#A0A0A0] leading-relaxed mb-6"
                      style={{
                        fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                      }}
                    >
                      {featuredPost.excerpt}
                    </p>
                    
                    <a
                      href={`/blog/${featuredPost.id}`}
                      className="inline-flex items-center gap-2 text-[#FFD700] hover:text-[#FFA500] font-semibold transition-colors duration-300"
                      style={{
                        fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                      }}
                    >
                      Read More
                      <ArrowRight className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Filter Tabs */}
        <section className="py-8 px-6 bg-[#FAFAFA] dark:bg-[#0F0F0F] border-t border-b border-[#E9EBF0] dark:border-[#333333]">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-wrap justify-center gap-4">
              {categories.map((category, index) => (
                <button
                  key={index}
                  className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                    index === 0 
                      ? 'bg-[#FFD700] text-black' 
                      : 'bg-white dark:bg-[#1E1E1E] text-[#7B7B7B] dark:text-[#A0A0A0] border border-[#E9EBF0] dark:border-[#333333] hover:bg-[#FFD700] hover:text-black hover:border-[#FFD700]'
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

        {/* Blog Posts Grid */}
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {regularPosts.map((post) => (
                <article
                  key={post.id}
                  className="bg-white dark:bg-[#1E1E1E] rounded-2xl overflow-hidden border border-[#E9EBF0] dark:border-[#333333] transition-all duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] dark:hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:-translate-y-1"
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                    />
                  </div>
                  
                  <div className="p-6">
                    <div className="flex items-center gap-4 mb-3">
                      <span
                        className="px-3 py-1 bg-[#FFD700] bg-opacity-10 text-[#FFD700] text-sm font-medium rounded-full"
                        style={{
                          fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                        }}
                      >
                        {post.category}
                      </span>
                    </div>
                    
                    <h3
                      className="text-black dark:text-white font-semibold mb-3 text-lg"
                      style={{
                        fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                      }}
                    >
                      {post.title}
                    </h3>
                    
                    <p
                      className="text-[#7B7B7B] dark:text-[#A0A0A0] text-sm leading-relaxed mb-4"
                      style={{
                        fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                      }}
                    >
                      {post.excerpt}
                    </p>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3 text-[#7B7B7B] dark:text-[#A0A0A0] text-xs">
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {post.date}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {post.readTime}
                        </span>
                      </div>
                      
                      <a
                        href={`/blog/${post.id}`}
                        className="text-[#FFD700] hover:text-[#FFA500] font-semibold text-sm transition-colors duration-300"
                        style={{
                          fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                        }}
                      >
                        Read More →
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter CTA */}
        <section className="py-16 md:py-24 px-6 bg-[#FFD700] bg-opacity-10 dark:bg-[#FFD700] dark:bg-opacity-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2
              className="text-black dark:text-white font-bold mb-6"
              style={{
                fontSize: "clamp(28px, 4vw, 42px)",
                fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              Stay Updated with Style Tips
            </h2>
            <p
              className="text-[#7B7B7B] dark:text-[#A0A0A0] text-lg mb-8 max-w-2xl mx-auto"
              style={{
                fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              Subscribe to our newsletter and never miss the latest fashion trends, styling tips, and exclusive content.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 rounded-full border border-[#E9EBF0] dark:border-[#333333] bg-white dark:bg-[#1E1E1E] text-black dark:text-white focus:outline-none focus:ring-2 focus:ring-[#FFD700] focus:border-transparent"
                style={{
                  fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              />
              <button
                className="bg-[#FFD700] hover:bg-[#FFA500] text-black font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105"
                style={{
                  fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}