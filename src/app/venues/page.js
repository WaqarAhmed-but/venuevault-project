import { Suspense } from "react";
import Link from "next/link";
const venues = [
{
    id: 1,
    name: "The Royal Palace",
    location: "Karachi",
    area: "Clifton, Karachi",
    rating: 4.9,
    reviews: 128,
    capacity: 1000,
    capacityLabel: "500–1000 Guests",
    price: 250000,
    category: "Luxury Venue",
    events: ["Wedding", "Mehndi", "Engagement"],
    image:
      "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=900",
},
{
    id: 2,
    name: "Ocean Pearl Marquee",
    location: "Karachi",
    area: "DHA, Karachi",
    rating: 4.8,
    reviews: 96,
    capacity: 600,
    capacityLabel: "300–600 Guests",
    price: 180000,
    category: "Popular Choice",
    events: ["Wedding", "Mehndi", "Reception"],
    image:
      "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=900",
},
{
    id: 3,
    name: "Gardenia Banquet",
    location: "Karachi",
    area: "Gulshan, Karachi",
    rating: 4.7,
    reviews: 84,
    capacity: 500,
    capacityLabel: "300–500 Guests",
    price: 150000,
    category: "Premium Venue",
    events: ["Mehndi", "Engagement", "Wedding"],
    image:
      "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=900",
},
{
    id: 4,
    name: "Grand Garden Marquee",
    location: "Lahore",
    area: "Lahore",
    rating: 4.8,
    reviews: 112,
    capacity: 700,
    capacityLabel: "300–700 Guests",
    price: 180000,
    category: "Popular Choice",
    events: ["Wedding", "Mehndi"],
    image:
    "https://images.unsplash.com/photo-1724855946369-9b4612c40fc2?w=900",
},
{
    id: 5,
    name: "Pearl Continental Hall",
    location: "Islamabad",
    area: "Islamabad",
    rating: 4.9,
    reviews: 145,
    capacity: 500,
    capacityLabel: "200–500 Guests",
    price: 150000,
    category: "Luxury Venue",
    events: ["Wedding", "Mehndi", "Engagement"],
    image:
      "https://images.unsplash.com/photo-1519741497674-611481863552?w=900",
},
];
const guestRanges = 
{
  "100-300": [100, 300],
  "300-500": [300, 500],
  "500-1000": [500, 1000],
  "1000+": [1000, Infinity],
};
async function VenuesContent({ searchParams })
{
  const params = await searchParams;
  const location = params?.location || "";
  const event = params?.event || "";
  const guests = params?.guests || "";
  const selectedRange = guestRanges[guests];
  const filteredVenues = venues.filter((venue) => 
    {
        const locationMatch =
        !location || venue.location === location;
        const eventMatch =
        !event || venue.events.includes(event);
        const guestMatch =
        !selectedRange ||
        (
        venue.capacity >= selectedRange[0] &&
        (selectedRange[0] === 1000 ||
        venue.capacity >= selectedRange[1])
        );
    return locationMatch && eventMatch && guestMatch;
    });
  return (
    <main className="min-h-screen bg-[#101010] text-white">
        {/* Page Header */}
        <section className="bg-[#171717] border-b border-white/10 py-16 px-6">
            <div className="max-w-7xl mx-auto">
                <p className="text-[#C5A46D] uppercase tracking-[4px] text-sm mb-4">
                    Find Your Perfect Venue
                </p>
                <h1 className="text-4xl md:text-5xl font-bold mb-5">
                    Explore Wedding Venues
                </h1>
                <p className="text-gray-400 max-w-2xl">
                    Discover beautiful wedding venues, compare prices
                    and find the perfect location for your special day.
                </p>
                <div className="flex flex-wrap gap-3 mt-8">
                    {location && (
                    <span className="bg-[#C5A46D]/10 text-[#C5A46D] px-4 py-2 rounded-full text-sm">
                        📍 {location}
                    </span>
                    )}
                    {event && (
                    <span className="bg-[#C5A46D]/10 text-[#C5A46D] px-4 py-2 rounded-full text-sm">
                        ✨ {event}
                    </span>
                    )}
                    {guests && (
                    <span className="bg-[#C5A46D]/10 text-[#C5A46D] px-4 py-2 rounded-full text-sm">
                        👥 {guests} Guests
                    </span>
                    )}
                </div>
            </div>
        </section>
        {/* Main Content */}
        <section className="max-w-7xl mx-auto px-6 py-14">
            <div className="flex flex-col md:flex-row justify-between gap-4 mb-10">
                <div>
                    <h2 className="text-2xl font-semibold">
                        Available Venues
                    </h2>
                    <p className="text-gray-400 mt-2">
                        Showing {filteredVenues.length} venues matching your search
                    </p>
                </div>
                <a
                href="/"
                className="text-[#C5A46D] border border-[#C5A46D] px-6 py-3 rounded-lg hover:bg-[#C5A46D] hover:text-black transition"
                >
                    ← Modify Search
                </a>
            </div>
            {/* Venue Grid */}
            {filteredVenues.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredVenues.map((venue) => (
                <div
                key={venue.id}
                className="group bg-[#181818] border border-white/10 rounded-2xl overflow-hidden hover:border-[#C5A46D]/60 transition duration-300"
                >
                    {/* Image */}
                    <div className="relative h-64 overflow-hidden">
                        <img
                        src={venue.image}
                        alt={venue.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                        />
                        <span className="absolute top-4 left-4 bg-[#C5A46D] text-black px-4 py-2 rounded-full text-xs font-semibold">
                            {venue.category}
                        </span>
                        <span className="absolute top-4 right-4 bg-white text-black px-3 py-2 rounded-full text-sm font-bold">
                            ★ {venue.rating}
                        </span>
                    </div>
                    {/* Details */}
                    <div className="p-6">
                        <h3 className="text-xl font-bold mb-2">
                            {venue.name}
                        </h3>
                        <p className="text-gray-400 text-sm mb-5">
                            📍 {venue.area}
                        </p>
                        <div className="border-t border-white/10 pt-5 grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-gray-500 text-sm">
                                    Guest Capacity
                                </p>
                                <p className="text-white font-medium mt-1">
                                    {venue.capacityLabel}
                                </p>
                            </div>
                            <div>
                                <p className="text-gray-500 text-sm">
                                    Starting From
                                </p>
                                <p className="text-[#C5A46D] font-bold mt-1">
                                    Rs. {venue.price.toLocaleString("en-PK")}
                                </p>
                            </div>
                        </div>
                        <div className="flex justify-between items-center mt-5 text-sm text-gray-400">
                            <span>★ {venue.reviews} Reviews</span>
                            <span>{venue.events.join(" · ")}</span>
                        </div>
                        <Link
                        href={`/venues/${venue.id}`}
                        className="block w-full mt-6 text-center border border-[#C5A46D] text-[#C5A46D] py-3 rounded-xl hover:bg-[#C5A46D] hover:text-black transition font-semibold"
                        >
                            View Details →
                        </Link>
                    </div>
                </div>))}
            </div>
            ) : (
            <div className="text-center py-24 bg-[#181818] rounded-2xl border border-white/10">
                <div className="text-5xl mb-5">🏛️</div>
                <h3 className="text-2xl font-bold mb-3">
                    No Venues Found
                </h3>
                <p className="text-gray-400 mb-8">
                    Try changing your location, event type or guest capacity.
                </p>
                <a
                href="/"
                className="bg-[#C5A46D] text-black px-7 py-3 rounded-lg font-semibold"
                >
                    Search Again
                </a>
            </div>)}
        </section>
    </main>);
}
export default function VenuesPage({ searchParams }) 
{
    return (
    <Suspense fallback={<div className="p-10 text-center">Loading venues...</div>}>
    <VenuesContent searchParams={searchParams} />
    </Suspense>
  );
}