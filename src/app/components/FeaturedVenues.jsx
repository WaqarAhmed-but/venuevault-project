const venues = [
  {
    id: 1,
    name: "The Royal Palace",
    location: "Karachi, Pakistan",
    capacity: "500–1000 Guests",
    price: "Rs. 250,000",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900",
    tag: "Luxury Venue",
  },
  {
    id: 2,
    name: "Grand Garden Marquee",
    location: "Lahore, Pakistan",
    capacity: "300–700 Guests",
    price: "Rs. 180,000",
    rating: "4.8",
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900",
    tag: "Popular Choice",
  },
  {
    id: 3,
    name: "Pearl Continental Hall",
    location: "Islamabad, Pakistan",
    capacity: "200–500 Guests",
    price: "Rs. 150,000",
    rating: "4.9",
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900",
    tag: "Premium Venue",
  },
];
export default function FeaturedVenues() 
{
  return (
    <section className="py-24 px-6 bg-[var(--background)]">
        <div className="max-w-7xl mx-auto">
        {/* Section Heading */}
            <div className="text-center mb-16">
                <p className="uppercase tracking-[4px] text-[#C5A46D] text-sm mb-4">
                    Handpicked For You
                </p>
                <h2 className="text-4xl md:text-5xl font-semibold mb-5">
                    Featured Wedding Venues
                </h2>
                <p className="text-gray-500 max-w-2xl mx-auto">
                    Explore our carefully selected collection of beautiful
                    wedding venues designed to make your special day unforgettable.
                </p>
            </div>
        {/* Venue Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {venues.map((venue) => (
            <div
            key={venue.id}
            className="group rounded-2xl overflow-hidden border border-[#C5A46D]/20 shadow-sm hover:shadow-2xl transition-all duration-500"
            >
                {/* Image */}
                <div className="relative h-64 overflow-hidden">
                    <img
                    src={venue.image}
                    alt={venue.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />
                    <span className="absolute top-5 left-5 bg-[#C5A46D] text-white text-xs font-semibold px-4 py-2 rounded-full">
                        {venue.tag}
                    </span>
                    <span className="absolute top-5 right-5 bg-white text-gray-900 text-sm font-semibold px-3 py-2 rounded-full">
                        ★ {venue.rating}
                    </span>
                </div>
                {/* Details */}
                <div className="p-6">
                    <h3 className="text-2xl font-semibold mb-2">
                        {venue.name}
                    </h3>
                    <p className="text-gray-500 text-sm mb-5">
                        📍 {venue.location}
                    </p>
                <div className="flex justify-between text-sm border-t border-gray-300/20 pt-5 mb-5">
                    <div>
                        <p className="text-gray-500 mb-1">Capacity</p>
                        <p className="font-medium">{venue.capacity}</p>
                    </div>
                    <div>
                        <p className="text-gray-500 mb-1">Starting From</p>
                        <p className="font-semibold text-[#C5A46D]">
                            {venue.price}
                        </p>
                    </div>
                </div>
                <button className="w-full py-3 rounded-xl border border-[#C5A46D] text-[#C5A46D] font-semibold hover:bg-[#C5A46D] hover:text-white transition-all duration-300">
                    View Details →
                </button>
            </div>
        </div>
        ))}
        </div>
            {/* View All */}
            <div className="text-center mt-14">
                <button className="px-8 py-4 bg-[#C5A46D] text-white rounded-full font-semibold hover:opacity-90 transition">
                    Explore All Venues →
                </button>
            </div>
        </div>
    </section>);
}