export default function ShopByCategory() {
  const categories = [
    {
      id: 1,
      name: "Clothing",
      description: "Elegant dresses, tops & bottoms",
      image: "https://images.unsplash.com/photo-1445205170230-053b83016050?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      href: "/products?category=clothing",
      items: "150+ items"
    },
    {
      id: 2,
      name: "Jewelry",
      description: "Handcrafted earrings, necklaces & rings",
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      href: "/products?category=jewelry",
      items: "85+ items"
    },
    {
      id: 3,
      name: "Perfumes",
      description: "Signature scents & luxury fragrances",
      image: "https://images.unsplash.com/photo-1541643600914-78b084683601?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      href: "/products?category=perfumes",
      items: "45+ items"
    },
    {
      id: 4,
      name: "Deodorants",
      description: "Premium body care essentials",
      image: "https://images.unsplash.com/photo-1556229174-5e42a09e1d2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80",
      href: "/products?category=deodorants",
      items: "25+ items"
    },
  ];

  return (
    <section
      className="py-16 md:py-24 px-6 bg-white dark:bg-[#121212]"
      style={{
        fontFamily: 'Open Sans, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
      }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2
            className="text-black dark:text-white font-bold mb-4"
            style={{
              fontSize: "clamp(32px, 4vw, 48px)",
              fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
            }}
          >
            Shop by Category
          </h2>
          <p className="text-[#7B7B7B] dark:text-[#A0A0A0] text-lg max-w-2xl mx-auto">
            Discover our carefully curated collections designed to elevate every aspect of your style.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category) => (
            <a
              key={category.id}
              href={category.href}
              className="group block bg-white dark:bg-[#1E1E1E] rounded-2xl overflow-hidden border border-[#E9EBF0] dark:border-[#333333] transition-all duration-300 hover:shadow-[0_12px_32px_rgba(0,0,0,0.15)] dark:hover:shadow-[0_12px_32px_rgba(0,0,0,0.4)] hover:-translate-y-2"
            >
              {/* Category Image */}
              <div className="aspect-[4/3] overflow-hidden bg-[#F5F5F7] dark:bg-[#2A2A2A] relative">
                <img
                  src={category.image}
                  alt={category.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-all duration-300"></div>
                <div className="absolute top-4 right-4 bg-white/90 dark:bg-black/90 text-black dark:text-white px-3 py-1 rounded-full text-sm font-medium">
                  {category.items}
                </div>
              </div>

              {/* Category Info */}
              <div className="p-6">
                <h3
                  className="text-black dark:text-white font-bold text-xl mb-2 group-hover:text-[#FFD700] transition-colors duration-300"
                  style={{
                    fontFamily: 'Montserrat, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
                  }}
                >
                  {category.name}
                </h3>
                <p className="text-[#7B7B7B] dark:text-[#A0A0A0] text-sm leading-relaxed mb-4">
                  {category.description}
                </p>
                <div className="flex items-center text-[#FFD700] font-semibold text-sm">
                  <span>Shop Now</span>
                  <svg 
                    className="w-4 h-4 ml-2 transition-transform duration-300 group-hover:translate-x-1" 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}