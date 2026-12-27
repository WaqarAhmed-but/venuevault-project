import Link from "next/link";
import { notFound } from "next/navigation";
import BookingForm from "../../components/BookingForm";
const venueData = 
{
    1: 
    {
        name: "The Royal Palace",
        location: "Clifton, Karachi, Pakistan",
        rating: 4.9,
        reviews: 128,
        capacity: "500–1000 Guests",
        price: 250000,
        category: "Luxury Venue",
        description:
        "Experience luxury and elegance at The Royal Palace. Featuring beautiful interiors, stunning chandeliers and spacious event areas, it is an ideal destination for unforgettable celebrations.",
        image:
        "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?w=1200",
        facilities: [
        "Air Conditioning",
        "Valet Parking",
        "Bridal Room",
        "Catering Service",
        "Sound System",
        "Decoration",
        ],
    },
    2: 
    {
        name: "Ocean Pearl Marquee",
        location: "DHA, Karachi, Pakistan",
        rating: 4.8,
        reviews: 96,
        capacity: "300–600 Guests",
        price: 180000,
        category: "Popular Choice",
        description:
        "Celebrate your special moments in a beautifully designed marquee with elegant decoration, comfortable seating and premium event facilities.",
        image:
        "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?w=1200",
        facilities: [
        "Air Conditioning",
        "Parking",
        "Bridal Room",
        "Catering",
        "Sound System",
        "Stage Decoration",
        ],
    },
    3: 
    {
        name: "Gardenia Banquet",
        location: "Gulshan, Karachi, Pakistan",
        rating: 4.7,
        reviews: 84,
        capacity: "300–500 Guests",
        price: 150000,
        category: "Premium Venue",
        description:
        "Gardenia Banquet offers an elegant atmosphere for weddings, mehndi celebrations and engagements with beautiful arrangements and comfortable facilities.",
        image:
        "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1200",
        facilities: [
        "Air Conditioning",
        "Parking",
        "Catering",
        "Bridal Room",
        "Photography Area",
        "Decoration",
        ],
    },
    4: 
    {
        name: "Grand Garden Marquee",
        location: "Lahore, Pakistan",
        rating: 4.8,
        reviews: 112,
        capacity: "300–700 Guests",
        price: 180000,
        category: "Popular Choice",
        description:
        "A beautiful marquee designed for grand wedding celebrations.",
        image:
        "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?w=1200",
        facilities: [
        "Air Conditioning",
        "Parking",
        "Catering",
        "Decoration",
        ],
    },
    5: 
    {
        name: "Pearl Continental Hall",
        location: "Islamabad, Pakistan",
        rating: 4.9,
        reviews: 145,
        capacity: "200–500 Guests",
        price: 150000,
        category: "Luxury Venue",
        description:
        "An elegant event space offering a luxurious setting for memorable wedding celebrations.",
        image:
        "https://images.unsplash.com/photo-1519741497674-611481863552?w=1200",
        facilities: [
        "Air Conditioning",
        "Valet Parking",
        "Catering",
        "Bridal Room",
        ],
    },
};
export default async function VenueDetailsPage({ params }) 
{
  const { id } = await params;
  const venue = venueData[id];
  if (!venue) 
    {
        notFound();
    }
  return (
    <main className="min-h-screen bg-[#101010] text-white">
        {/* Hero Image */}
        <section className="relative h-[450px] md:h-[550px]">
            <img
            src={venue.image}
            alt={venue.name}
            className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/60" />
            <div className="absolute bottom-12 left-6 md:left-20">
                <span className="bg-[#C5A46D] text-black px-4 py-2 rounded-full text-sm font-semibold">
                    {venue.category}
                </span>
                <h1 className="text-4xl md:text-6xl font-bold mt-5">
                    {venue.name}
                </h1>
                <p className="text-gray-200 mt-4">
                    📍 {venue.location}
                </p>
                <p className="text-[#D8BD86] mt-3">
                    ★ {venue.rating} ({venue.reviews} Reviews)
                </p>
            </div>
        </section>
        {/* Main Details */}
        <section className="max-w-7xl mx-auto px-6 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                {/* Left Content */}
                <div className="lg:col-span-2">
                    <h2 className="text-3xl font-bold mb-6">
                        About This Venue
                    </h2>
                    <p className="text-gray-400 leading-8">
                        {venue.description}
                    </p>
                    {/* Facilities */}
                    <h2 className="text-3xl font-bold mt-14 mb-8">
                        Facilities & Services
                    </h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-5">
                        {venue.facilities.map((facility, index) => (
                        <div
                        key={index}
                        className="bg-[#1B1B1B] border border-white/10 rounded-xl p-5 text-gray-300"
                        >
                            <span className="text-[#C5A46D] text-xl">✦</span>
                            <p className="mt-3 font-medium">
                                {facility}
                            </p>
                        </div>))}
                    </div>
                    {/* Capacity */}
                    <h2 className="text-3xl font-bold mt-14 mb-6">
                        Venue Information
                    </h2>
                    <div className="bg-[#1B1B1B] border border-white/10 rounded-xl p-6">
                        <p className="text-gray-400">
                            Maximum Guest Capacity
                        </p>
                        <p className="text-[#C5A46D] text-2xl font-bold mt-2">
                            {venue.capacity}
                        </p>
                    </div>
                </div>
                {/* Booking Card */}
                <aside>
                    <div className="bg-[#1B1B1B] border border-[#C5A46D]/40 rounded-2xl p-7 sticky top-24">
                        <p className="text-gray-400">
                            Starting From
                        </p>
                        <h2 className="text-3xl font-bold text-[#C5A46D] mt-2">
                            Rs. {venue.price.toLocaleString("en-PK")}
                        </h2>
                        <p className="text-gray-500 text-sm mt-2">
                            Contact venue for final packages and pricing.
                        </p>
                        <hr className="border-white/10 my-7" />
                        <p className="text-gray-400 mb-3">
                            Guest Capacity
                        </p>
                        <p className="font-semibold">
                            {venue.capacity}
                        </p>
                        <div className="mt-6">
                            <BookingForm
                            venueId={id}
                            venueName={venue.name}
                            />
                        </div>
                        <Link
                        href="/venues"
                        className="block text-center border border-white/20 py-4 rounded-xl mt-4 hover:border-[#C5A46D] transition"
                        >
                            ← Back to Venues
                        </Link>
                    </div>
                </aside>
            </div>
        </section>
    </main>);
}