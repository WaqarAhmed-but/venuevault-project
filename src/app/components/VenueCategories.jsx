const categories = [
  {
    id: 1,
    name: "Luxury Banquet Halls",
    description: "Elegant interiors for unforgettable celebrations.",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900",
  },
  {
    id: 2,
    name: "Wedding Marquees",
    description: "Beautiful spaces for grand wedding celebrations.",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900",
  },
  {
    id: 3,
    name: "Outdoor Gardens",
    description: "Celebrate your love surrounded by nature.",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=900",
  },
  {
    id: 4,
    name: "Farmhouses",
    description: "Private and spacious venues for special occasions.",
    image: "https://images.unsplash.com/photo-1510076857177-7470076d4098?w=900",
  },
  {
    id: 5,
    name: "Hotel Ballrooms",
    description: "Experience luxury and exceptional hospitality.",
    image: "https://images.unsplash.com/photo-1507504031003-b417219a0fde?w=900",
  },
  {
    id: 6,
    name: "Destination Weddings",
    description: "Create magical memories in extraordinary locations.",
    image: "https://images.unsplash.com/photo-1537633552985-df8429e8048b?w=900",
  },
];
export default function VenueCategories() 
{
  return (
    <section className="py-24 px-6 bg-[var(--background)]">
        <div className="max-w-7xl mx-auto">
            {/* Heading */}
            <div className="text-center mb-16">
                <p className="uppercase tracking-[4px] text-[#C5A46D] text-sm mb-4">
                    Find Your Perfect Setting
                </p>
                <h2 className="text-4xl md:text-5xl font-semibold mb-5">
                    Explore Venue Categories
                </h2>
                <p className="text-gray-500 max-w-2xl mx-auto">
                    From luxurious banquet halls to beautiful outdoor gardens,
                    discover a venue that perfectly matches your celebration.
                </p>
            </div>
            {/* Category Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
                {categories.map((category) => (
                <div
                key={category.id}
                className="group relative h-[340px] rounded-2xl overflow-hidden cursor-pointer"
                >
                    {/* Background Image */}
                    <img
                    src={category.image}
                    alt={category.name}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    {/* Dark Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                    {/* Content */}
                    <div className="absolute bottom-0 left-0 w-full p-7 text-white">
                        <h3 className="text-2xl font-semibold mb-2">
                            {category.name}
                        </h3>
                        <p className="text-gray-200 text-sm mb-5">
                            {category.description}
                        </p>
                        <span className="inline-flex items-center gap-2 text-[#D8BD86] font-semibold text-sm group-hover:gap-4 transition-all duration-300">
                            Explore Category →
                        </span>
                    </div>
                </div>))}
            </div>
        </div>
    </section>);
}