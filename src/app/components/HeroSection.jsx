"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function HeroSection() 
{
  const router = useRouter();
  const [location, setLocation] = useState("");
  const [event, setEvent] = useState("");
  const [guests, setGuests] = useState("");
  const handleSearch = () => 
    {
        if (!location || !event || !guests) 
        {
            alert("Please select location, event type and guest capacity.");
            return;
        }
        const params = new URLSearchParams({
        location,
        event,
        guests,
        });
        router.push(`/venues?${params.toString()}`);
    };
  return (
    <section
    className="relative min-h-[650px] flex items-center justify-center bg-cover bg-center"
    style={
    {
        backgroundImage:
        "linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.55)), url('https://images.unsplash.com/photo-1519741497674-611481863552?w=2000')",
    }}
    >
        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center text-white">
            <p className="uppercase tracking-[5px] text-[#D8BD86] text-sm mb-6">
                Discover Extraordinary Wedding Venues
            </p>
            <h1 className="text-5xl md:text-7xl font-semibold leading-tight mb-6">
                Where Your <br />
                <span className="text-[#D8BD86]">Forever</span> Begins.
            </h1>
            <p className="text-lg md:text-xl text-gray-200 max-w-2xl mx-auto mb-10">
                Discover exceptional wedding venues and create unforgettable
                memories for your most special day.
            </p>
            {/* Search Box */}
            <div className="bg-white rounded-2xl p-4 shadow-2xl grid grid-cols-1 md:grid-cols-4 gap-3 text-left">
                {/* Location */}
                <div className="p-3">
                    <label className="text-xs text-gray-500 font-semibold">
                        LOCATION
                    </label>
                    <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full mt-2 text-gray-800 outline-none bg-white"
                    >
                        <option value="">Select Location</option>
                        <option value="Karachi">Karachi</option>
                        <option value="Lahore">Lahore</option>
                        <option value="Islamabad">Islamabad</option>
                    </select>
                </div>
                {/* Event Type */}
                <div className="p-3">
                    <label className="text-xs text-gray-500 font-semibold">
                        EVENT TYPE
                    </label>
                    <select
                    value={event}
                    onChange={(e) => setEvent(e.target.value)}
                    className="w-full mt-2 text-gray-800 outline-none bg-white"
                    >
                        <option value="">Select Event</option>
                        <option value="Wedding">Wedding</option>
                        <option value="Mehndi">Mehndi</option>
                        <option value="Engagement">Engagement</option>
                        <option value="Reception">Reception</option>
                    </select>
                </div>
                {/* Guests */}
                <div className="p-3">
                    <label className="text-xs text-gray-500 font-semibold">
                        GUESTS
                    </label>
                    <select
                    value={guests}
                    onChange={(e) => setGuests(e.target.value)}
                    className="w-full mt-2 text-gray-800 outline-none bg-white"
                    >
                        <option value="">Guest Capacity</option>
                        <option value="100-300">100–300</option>
                        <option value="300-500">300–500</option>
                        <option value="500-1000">500–1000</option>
                        <option value="1000+">1000+</option>
                    </select>
                </div>
                {/* Search Button */}
                <button
                onClick={handleSearch}
                className="bg-[#C5A46D] hover:bg-[#B18D56] text-white rounded-xl font-semibold transition-all p-4"
                >
                    Search Venues →
                </button>
            </div>
        </div>
    </section>);
}