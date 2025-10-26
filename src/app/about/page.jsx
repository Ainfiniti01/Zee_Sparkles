import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { Award, Heart, Users, Sparkles, Star } from "lucide-react";

export default function AboutPage() {
  const milestones = [
    {
      year: "2019",
      title: "The Beginning",
      description:
        "Started with a dream to create beautiful, sustainable fashion pieces that empower individuals.",
    },
    {
      year: "2020",
      title: "First Collection",
      description:
        "Launched our debut collection featuring handcrafted jewelry and elegant clothing pieces.",
    },
    {
      year: "2022",
      title: "International Recognition",
      description:
        "Received awards for sustainable fashion design and ethical manufacturing practices.",
    },
    {
      year: "2025",
      title: "Expanding Horizons",
      description:
        "Opened our flagship store and expanded into perfumes and luxury accessories.",
    },
  ];

  const values = [
    {
      icon: <Sparkles className="w-8 h-8 text-[#FFD700]" />,
      title: "Quality Craftsmanship",
      description:
        "Every piece is meticulously crafted by skilled artisans using the finest materials and traditional techniques.",
    },
    {
      icon: <Heart className="w-8 h-8 text-[#FFD700]" />,
      title: "Sustainable Fashion",
      description:
        "We're committed to environmentally responsible practices and ethical sourcing throughout our supply chain.",
    },
    {
      icon: <Users className="w-8 h-8 text-[#FFD700]" />,
      title: "Customer-Centric",
      description:
        "Your satisfaction is our priority. We listen, adapt, and continuously improve based on your feedback.",
    },
    {
      icon: <Award className="w-8 h-8 text-[#FFD700]" />,
      title: "Innovation",
      description:
        "We blend timeless elegance with contemporary design to create pieces that are both classic and modern.",
    },
  ];

  const reviews = [
    {
      name: "Dummy Name 1",
      rating: 5,
      text: "Dummy review text here. Amazing quality and beautiful designs!",
    },
    {
      name: "Dummy Name 2",
      rating: 5,
      text: "Dummy review text here. Love the attention to detail and craftsmanship.",
    },
    {
      name: "Dummy Name 3",
      rating: 4,
      text: "Dummy review text here. Great customer service and fast delivery.",
    },
    {
      name: "Dummy Name 4",
      rating: 5,
      text: "Dummy review text here. Exceeded my expectations in every way!",
    },
  ];

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? "text-[#FFD700] fill-current" : "text-gray-300"}`}
      />
    ));
  };

  return (
    <div className="min-h-screen bg-white dark:bg-[#121212]">
      <Header />

      <main>
        {/* Hero Section */}
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
              {/* Designer Image */}
              <div className="order-2 lg:order-1">
                <div className="relative">
                  <div
                    className="w-full max-w-md mx-auto aspect-[4/5] bg-[#F5F5F7] dark:bg-[#2A2A2A] rounded-3xl overflow-hidden"
                    style={{
                      transform: "rotate(-2deg)",
                      boxShadow: "0 12px 40px rgba(0,0,0,0.15)",
                    }}
                  >
                    <div className="">
              <div className="relative w-[500px] flex flex-col rounded-xl overflow-hidden shadow-xl bg-white">
                <img src="/images/img2.jpg" alt="Damilola" className=" w-full object-cover h-[500px] rounded-t-xl" />
                <div className="h-[15%] dark:bg-[#2A2A2A] text-yellow-400 text-center py-2">
                  <h3 className="text-lg font-semibold">Damilola</h3>
                  <p className="text-sm">Founder & Fashionist</p>
                </div>
                <span className="absolute bottom-1 right-12 bg-[#FFC700] text-black px-4 py-2 shadow-xl font-semibold">
                  Est. 2022
                </span>
              </div>
              
              {/* <div className="relative h-[500px] w-full rounded-xl overflow-hidden text-purple-100">
                <img src="/images/img.jpg" alt="Damola" 
                  className="absolute insert-0 h-full w-full object-cover"/>
                <div className="absolute bottom-0 left-0 w-full bg-black/50 text-purple-500 p-4">
                  <h3 className="text-2xl font-bold mb-2">Damola</h3>
                  <p className="text-lg opacity-90">Founder & CEO</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-6 bg-[#FFC700] text-black px-4 py-2 rounded-full font-semibold">
                Est. 2022
              </div> */}
            </div>
                  </div>

                  {/* Floating elements */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-[#FFD700] rounded-full opacity-80"></div>
                  <div className="absolute -bottom-6 -left-6 w-8 h-8 bg-[#FFD700] rounded-full opacity-60"></div>
                </div>
              </div>

              {/* Brand Story */}
              <div className="order-1 lg:order-2">
                <h1
                  className="text-black dark:text-white font-bold mb-6"
                  style={{
                    fontSize: "clamp(36px, 5vw, 56px)",
                    fontFamily:
                      'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  Our Story
                </h1>

                <div
                  className="space-y-6 text-[#7B7B7B] dark:text-[#A0A0A0] text-lg leading-relaxed"
                  style={{
                    fontFamily:
                      'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  <p>
                    Dummy text for brand story. Lorem ipsum dolor sit amet,
                    consectetur adipiscing elit. Sed do eiusmod tempor
                    incididunt ut labore et dolore magna aliqua. Ut enim ad
                    minim veniam, quis nostrud exercitation ullamco laboris.
                  </p>

                  <p>
                    Dummy brand story continuation. Duis aute irure dolor in
                    reprehenderit in voluptate velit esse cillum dolore eu
                    fugiat nulla pariatur. Excepteur sint occaecat cupidatat non
                    proident, sunt in culpa qui officia deserunt mollit anim id
                    est laborum.
                  </p>

                  <p>
                    Dummy text here about our journey and commitment to
                    excellence. Sed ut perspiciatis unde omnis iste natus error
                    sit voluptatem accusantium doloremque laudantium, totam rem
                    aperiam.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Timeline Section */}
        <section className="py-16 md:py-24 px-6 bg-[#FAFAFA] dark:bg-[#0F0F0F]">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2
                className="text-black dark:text-white font-bold mb-4"
                style={{
                  fontSize: "clamp(32px, 4vw, 48px)",
                  fontFamily:
                    'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                Our Journey
              </h2>
              <p
                className="text-[#7B7B7B] dark:text-[#A0A0A0] text-lg max-w-2xl mx-auto"
                style={{
                  fontFamily:
                    'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                Key milestones that have shaped our brand and vision over the
                years.
              </p>
            </div>

            <div className="space-y-12">
              {milestones.map((milestone, index) => (
                <div
                  key={index}
                  className="flex flex-col md:flex-row gap-6 md:gap-8 items-start group"
                >
                  <div className="flex-shrink-0">
                    <div className="w-20 h-20 bg-[#FFD700] rounded-full flex items-center justify-center text-black font-bold text-lg transition-transform duration-300 group-hover:scale-110">
                      {milestone.year}
                    </div>
                  </div>

                  <div className="flex-1">
                    <h3
                      className="text-black dark:text-white font-semibold mb-3 text-xl"
                      style={{
                        fontFamily:
                          'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                      }}
                    >
                      {milestone.title}
                    </h3>
                    <p
                      className="text-[#7B7B7B] dark:text-[#A0A0A0] leading-relaxed"
                      style={{
                        fontFamily:
                          'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                      }}
                    >
                      {milestone.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Values Section */}
        <section className="py-16 md:py-24 px-6 bg-white dark:bg-[#121212]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2
                className="text-black dark:text-white font-bold mb-4"
                style={{
                  fontSize: "clamp(32px, 4vw, 48px)",
                  fontFamily:
                    'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                Our Values
              </h2>
              <p
                className="text-[#7B7B7B] dark:text-[#A0A0A0] text-lg max-w-2xl mx-auto"
                style={{
                  fontFamily:
                    'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                The principles that guide everything we do and shape every
                decision we make.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {values.map((value, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-[#1E1E1E] p-8 rounded-2xl border border-[#E9EBF0] dark:border-[#333333] transition-all duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] dark:hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)] hover:-translate-y-1"
                >
                  <div className="mb-6">
                    <div className="w-16 h-16 bg-[#FFD700] bg-opacity-10 rounded-full flex items-center justify-center">
                      {value.icon}
                    </div>
                  </div>

                  <h3
                    className="text-black dark:text-white font-semibold mb-4 text-xl"
                    style={{
                      fontFamily:
                        'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                    }}
                  >
                    {value.title}
                  </h3>

                  <p
                    className="text-[#7B7B7B] dark:text-[#A0A0A0] leading-relaxed"
                    style={{
                      fontFamily:
                        'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                    }}
                  >
                    {value.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Reviews Section */}
        <section className="py-16 md:py-24 px-6 bg-[#FAFAFA] dark:bg-[#0F0F0F]">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2
                className="text-black dark:text-white font-bold mb-4"
                style={{
                  fontSize: "clamp(32px, 4vw, 48px)",
                  fontFamily:
                    'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                What Our Customers Say
              </h2>
              <p
                className="text-[#7B7B7B] dark:text-[#A0A0A0] text-lg max-w-2xl mx-auto"
                style={{
                  fontFamily:
                    'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                Read what our amazing customers have to say about their
                experience with us.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
              {reviews.map((review, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-[#1E1E1E] p-6 rounded-2xl border border-[#E9EBF0] dark:border-[#333333] transition-all duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] dark:hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)]"
                >
                  <div className="flex items-center gap-1 mb-3">
                    {renderStars(review.rating)}
                  </div>

                  <p
                    className="text-[#7B7B7B] dark:text-[#A0A0A0] mb-4 leading-relaxed"
                    style={{
                      fontFamily:
                        'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                    }}
                  >
                    "{review.text}"
                  </p>

                  <p
                    className="text-black dark:text-white font-semibold"
                    style={{
                      fontFamily:
                        'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                    }}
                  >
                    {review.name}
                  </p>
                </div>
              ))}
            </div>

            <div className="text-center">
              <a
                href="/reviews"
                className="bg-[#FFD700] hover:bg-[#FFA500] text-black font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105 inline-block"
                style={{
                  fontFamily:
                    'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                More Reviews
              </a>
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
                fontFamily:
                  'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              Ready to Join Our Fashion Journey?
            </h2>
            <p
              className="text-[#7B7B7B] dark:text-[#A0A0A0] text-lg mb-8 max-w-2xl mx-auto"
              style={{
                fontFamily:
                  'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              Discover our latest collection and become part of the Zee Sparkles
              family. Let's create something beautiful together.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/products"
                className="bg-[#FFD700] hover:bg-[#FFA500] text-black font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105"
                style={{
                  fontFamily:
                    'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                Shop Collection
              </a>
              <a
                href="/contact"
                className="bg-black dark:bg-white text-white dark:text-black font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105"
                style={{
                  fontFamily:
                    'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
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
