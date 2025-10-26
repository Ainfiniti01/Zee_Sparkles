import Header from "../../components/Header";
import Footer from "../../components/Footer";
import { Plus, Minus, HelpCircle } from "lucide-react";
import { useState } from "react";

export default function FAQPage() {
  const [openItems, setOpenItems] = useState(new Set());

  const toggleItem = (id) => {
    const newOpenItems = new Set(openItems);
    if (newOpenItems.has(id)) {
      newOpenItems.delete(id);
    } else {
      newOpenItems.add(id);
    }
    setOpenItems(newOpenItems);
  };

  const faqData = [
    {
      id: 1,
      category: "Orders & Shipping",
      questions: [
        {
          id: 11,
          question: "Do you deliver nationwide?",
          answer: "Yes, we deliver nationwide! We offer free shipping on orders over $100. Standard delivery takes 3-5 business days, and express delivery is available for 1-2 business days."
        },
        {
          id: 12,
          question: "How can I track my order?",
          answer: "Once your order ships, you'll receive a tracking number via email. You can use this number to track your package on our website or directly with our shipping partner."
        },
        {
          id: 13,
          question: "Can I change or cancel my order?",
          answer: "You can modify or cancel your order within 2 hours of placing it. After that, if the order hasn't shipped yet, please contact our customer service team and we'll do our best to help."
        }
      ]
    },
    {
      id: 2,
      category: "Custom Services",
      questions: [
        {
          id: 21,
          question: "Do you do custom tailoring?",
          answer: "Absolutely! We offer custom tailoring for dresses, suits, and other clothing items. Our experienced tailors will work with you to create the perfect fit and style."
        },
        {
          id: 22,
          question: "How long does it take to sew a custom outfit?",
          answer: "Custom outfits typically take 2-4 weeks depending on the complexity of the design. During busy seasons (wedding season, holidays), it may take up to 6 weeks. We'll give you an exact timeline when you place your order."
        },
        {
          id: 23,
          question: "Can I bring my own design or fabric?",
          answer: "Yes! We welcome your creative ideas. You can bring your own design sketches, inspiration photos, or even your own fabric. Our team will work with you to bring your vision to life."
        }
      ]
    },
    {
      id: 3,
      category: "Products & Quality",
      questions: [
        {
          id: 31,
          question: "What materials do you use in your jewelry?",
          answer: "We use high-quality materials including 14k and 18k gold, sterling silver, genuine gemstones, and certified diamonds. All our jewelry comes with authenticity certificates."
        },
        {
          id: 32,
          question: "Are your perfumes original or inspired?",
          answer: "All our perfumes are original formulations created exclusively for our brand. We work with master perfumers to create unique scents that reflect our brand's elegance and sophistication."
        },
        {
          id: 33,
          question: "How should I care for my purchases?",
          answer: "Each item comes with specific care instructions. Generally: store jewelry in a dry place, follow washing instructions for clothing, and keep perfumes away from direct sunlight. We also offer professional cleaning services."
        }
      ]
    },
    {
      id: 4,
      category: "Returns & Exchanges",
      questions: [
        {
          id: 41,
          question: "What is your return policy?",
          answer: "We accept returns within 30 days of purchase for unworn items in original condition with tags attached. Custom items are non-returnable unless there's a defect."
        },
        {
          id: 42,
          question: "Can I exchange items for different sizes?",
          answer: "Yes! We offer free size exchanges within 30 days. Just contact us to arrange the exchange, and we'll send you a prepaid return label."
        },
        {
          id: 43,
          question: "Do you offer refunds or store credit?",
          answer: "We offer both! You can choose between a full refund to your original payment method or store credit (which gives you an extra 10% bonus value)."
        }
      ]
    },
    {
      id: 5,
      category: "Appointments & Consultations",
      questions: [
        {
          id: 51,
          question: "Can I book a styling consultation?",
          answer: "Yes! We offer personal styling consultations either in-store or virtually. Our stylists will help you choose pieces that complement your style, body type, and lifestyle."
        },
        {
          id: 52,
          question: "Do you offer bridal consultations?",
          answer: "Absolutely! We specialize in bridal fashion and accessories. Our bridal consultations include dress fittings, jewelry selection, and complete wedding day styling services."
        },
        {
          id: 53,
          question: "How do I schedule an appointment?",
          answer: "You can book appointments through our website, call us directly, or use our WhatsApp booking service. We recommend booking at least 1 week in advance, especially during busy seasons."
        }
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-[#121212]">
      <Header />
      
      <main>
        {/* Hero Section */}
        <section className="py-16 md:py-24 px-6 bg-[#FAFAFA] dark:bg-[#0F0F0F]">
          <div className="max-w-4xl mx-auto text-center">
            <div className="flex items-center justify-center gap-3 mb-6">
              <HelpCircle className="w-8 h-8 text-[#FFD700]" />
              <h1
                className="text-black dark:text-white font-bold"
                style={{
                  fontSize: "clamp(36px, 5vw, 56px)",
                  fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                Frequently Asked Questions
              </h1>
            </div>
            
            <p
              className="text-[#7B7B7B] dark:text-[#A0A0A0] text-lg max-w-2xl mx-auto"
              style={{
                fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              Find answers to the most common questions about our products, services, and policies. Can't find what you're looking for? Contact us directly!
            </p>
          </div>
        </section>

        {/* FAQ Content */}
        <section className="py-16 md:py-24 px-6">
          <div className="max-w-4xl mx-auto">
            {faqData.map((category) => (
              <div key={category.id} className="mb-12">
                <h2
                  className="text-black dark:text-white font-bold mb-8 text-2xl md:text-3xl"
                  style={{
                    fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  {category.category}
                </h2>
                
                <div className="space-y-4">
                  {category.questions.map((faq) => (
                    <div
                      key={faq.id}
                      className="bg-white dark:bg-[#1E1E1E] rounded-2xl border border-[#E9EBF0] dark:border-[#333333] transition-all duration-300 hover:shadow-[0_8px_24px_rgba(0,0,0,0.12)] dark:hover:shadow-[0_8px_24px_rgba(0,0,0,0.3)]"
                    >
                      <button
                        onClick={() => toggleItem(faq.id)}
                        className="w-full p-6 text-left flex items-center justify-between"
                      >
                        <h3
                          className="text-black dark:text-white font-semibold text-lg pr-4"
                          style={{
                            fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                          }}
                        >
                          {faq.question}
                        </h3>
                        
                        <div className="flex-shrink-0">
                          {openItems.has(faq.id) ? (
                            <Minus className="w-5 h-5 text-[#FFD700]" />
                          ) : (
                            <Plus className="w-5 h-5 text-[#FFD700]" />
                          )}
                        </div>
                      </button>
                      
                      {openItems.has(faq.id) && (
                        <div className="px-6 pb-6">
                          <div className="pt-4 border-t border-[#E9EBF0] dark:border-[#333333]">
                            <p
                              className="text-[#7B7B7B] dark:text-[#A0A0A0] leading-relaxed"
                              style={{
                                fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                              }}
                            >
                              {faq.answer}
                            </p>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Contact CTA */}
        <section className="py-16 md:py-24 px-6 bg-[#FFD700] bg-opacity-10 dark:bg-[#FFD700] dark:bg-opacity-20">
          <div className="max-w-4xl mx-auto text-center">
            <h2
              className="text-black dark:text-white font-bold mb-6"
              style={{
                fontSize: "clamp(28px, 4vw, 42px)",
                fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              Still Have Questions?
            </h2>
            <p
              className="text-[#7B7B7B] dark:text-[#A0A0A0] text-lg mb-8 max-w-2xl mx-auto"
              style={{
                fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
              }}
            >
              Our customer service team is here to help! Get in touch and we'll respond within 24 hours.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/contact"
                className="bg-[#FFD700] hover:bg-[#FFA500] text-black font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105"
                style={{
                  fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                Contact Us
              </a>
              <a
                href="tel:+1234567890"
                className="bg-black dark:bg-white text-white dark:text-black font-semibold px-8 py-4 rounded-full transition-all duration-300 transform hover:scale-105"
                style={{
                  fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                }}
              >
                Call Now
              </a>
            </div>
          </div>
        </section>
      </main>
      
      <Footer />
    </div>
  );
}