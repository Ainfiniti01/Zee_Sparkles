import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { Star } from "lucide-react";

export default function ReviewsPage() {
  const reviews = [
    {
      name: "Dummy Name 1",
      rating: 5,
      text: "Dummy review text here. Amazing quality and beautiful designs! The attention to detail is remarkable and the customer service was exceptional."
    },
    {
      name: "Dummy Name 2", 
      rating: 5,
      text: "Dummy review text here. Love the attention to detail and craftsmanship. Every piece feels luxurious and well-made."
    },
    {
      name: "Dummy Name 3",
      rating: 4,
      text: "Dummy review text here. Great customer service and fast delivery. The packaging was beautiful and the product exceeded expectations."
    },
    {
      name: "Dummy Name 4",
      rating: 5,
      text: "Dummy review text here. Exceeded my expectations in every way! The quality is outstanding and the design is timeless."
    },
    {
      name: "Dummy Name 5",
      rating: 5,
      text: "Dummy review text here. Perfect fit and beautiful colors. The fabric quality is excellent and it feels amazing to wear."
    },
    {
      name: "Dummy Name 6",
      rating: 4,
      text: "Dummy review text here. Very satisfied with my purchase. The jewelry pieces are stunning and receive compliments everywhere I go."
    },
    {
      name: "Dummy Name 7",
      rating: 5,
      text: "Dummy review text here. Outstanding quality and unique designs. This brand truly understands fashion and elegance."
    },
    {
      name: "Dummy Name 8",
      rating: 5,
      text: "Dummy review text here. Fast shipping and excellent packaging. The perfume smells divine and lasts all day long."
    },
    {
      name: "Dummy Name 9",
      rating: 4,
      text: "Dummy review text here. Beautiful collection and great prices. The clothing fits perfectly and the style is exactly what I was looking for."
    },
    {
      name: "Dummy Name 10",
      rating: 5,
      text: "Dummy review text here. Highly recommend this brand! The quality speaks for itself and the designs are absolutely gorgeous."
    },
    {
      name: "Dummy Name 11",
      rating: 5,
      text: "Dummy review text here. Love everything about this brand. From the beautiful designs to the excellent customer service, everything is perfect."
    },
    {
      name: "Dummy Name 12",
      rating: 4,
      text: "Dummy review text here. Great experience overall. The products are well-made and the attention to detail is impressive."
    },
    {
      name: "Dummy Name 13",
      rating: 5,
      text: "Dummy review text here. Amazing quality for the price. The deodorants smell fantastic and work great all day."
    },
    {
      name: "Dummy Name 14",
      rating: 5,
      text: "Dummy review text here. Excellent craftsmanship and beautiful designs. This is now my go-to brand for fashion and accessories."
    },
    {
      name: "Dummy Name 15",
      rating: 4,
      text: "Dummy review text here. Very pleased with my order. The quality is consistent and the style is modern yet timeless."
    }
  ];

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'text-[#FFD700] fill-current' : 'text-gray-300'}`}
      />
    ));
  };

  const averageRating = (reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length).toFixed(1);
  const totalReviews = reviews.length;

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
              Customer Reviews
            </h1>
            
            <div className="flex items-center justify-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                {renderStars(5)}
              </div>
              <span
                className="text-2xl font-bold text-black dark:text-white"
                style={{
                  fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                {averageRating}
              </span>
              <span
                className="text-[#7B7B7B] dark:text-[#A0A0A0]"
                style={{
                  fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                ({totalReviews} reviews)
              </span>
            </div>
            
            <p
              className="text-[#7B7B7B] dark:text-[#A0A0A0] text-lg max-w-2xl mx-auto"
              style={{
                fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              Read what our amazing customers have to say about their experience with Zee Sparkles.
            </p>
          </div>
        </section>

        {/* Reviews Grid */}
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {reviews.map((review, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-[#1E1E1E] p-6 rounded-2xl border border-[#E9EBF0] dark:border-[#333333] transition-all duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] dark:hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:-translate-y-1"
                >
                  <div className="flex items-center gap-1 mb-4">
                    {renderStars(review.rating)}
                  </div>
                  
                  <p
                    className="text-[#7B7B7B] dark:text-[#A0A0A0] mb-4 leading-relaxed"
                    style={{
                      fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                    }}
                  >
                    "{review.text}"
                  </p>
                  
                  <p
                    className="text-black dark:text-white font-semibold"
                    style={{
                      fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                    }}
                  >
                    {review.name}
                  </p>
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
              Join Our Happy Customers
            </h2>
            <p
              className="text-[#7B7B7B] dark:text-[#A0A0A0] text-lg mb-8 max-w-2xl mx-auto"
              style={{
                fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              Experience the quality and elegance that our customers love. Shop our collection today!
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
                Get in Touch
              </a>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}