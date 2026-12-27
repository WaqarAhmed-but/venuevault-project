"use client";
import { useState } from "react";

export default function BookingForm({ venueId, venueName }) 
{
    console.log("BookingForm rendered", { venueId, venueName });
    const [formData, setFormData] = useState
    (
        {
            fullName: "",
            phone: "",
            email: "",
            eventType: "",
            eventDate: "",
            guests: "",
            message: "",
        }
    );
    const [submitted, setSubmitted] = useState(false);
    console.log("Booking submitted state:", submitted);
    const handleChange = (e) => 
    {
        setFormData
        (
            {
                ...formData,
                [e.target.name]: e.target.value,
            }
        );
    };
    const handleSubmit = async (e) => 
    {
        e.preventDefault();
        if (new Date(formData.eventDate) < new Date(new Date().toDateString())) 
        {
            alert("Please select a future date.");
            return;
        }
        try 
        {
            const response = await fetch("/api/bookings", 
            {
                method: "POST",
                headers: 
                {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                venueId,
                venueName,
                fullName: formData.fullName,
                phone: formData.phone,
                email: formData.email,
                eventType: formData.eventType,
                eventDate: formData.eventDate,
                guestCount: Number(formData.guests),
                message: formData.message,
                }),
            });
            const result = await response.json();
            if (!response.ok || !result.success) 
            {
                alert(result.message || "Unable to submit booking.");
                return;
            }
            setSubmitted(true);
        } 
        catch (error) 
        {
            console.error("Booking submission error:", error);
            alert("Something went wrong. Please try again.");
        }
    };
    const inputClass =
    "w-full rounded-lg border border-white/15 bg-[#252525] px-4 py-3 text-white outline-none focus:border-[#C5A46D]";
    if (submitted) {
        return (
            <div className="mt-6 rounded-2xl border border-[#C5A46D]/40 bg-[#1B1B1B] p-6 text-center">
                <div className="mb-4 text-5xl text-[#C5A46D]">✓</div>
                <h3 className="text-2xl font-bold text-[#C5A46D]">
                    Booking Request Received!
                </h3>
                <p className="mt-3 text-gray-300">
                    Thank you, {formData.fullName}!
                </p>
                <p className="mt-2 text-gray-400">
                    Your booking request for {venueName} has been prepared successfully.
                </p>
                <p className="mt-4 text-xs text-gray-500">
                    Your booking request has been successfully saved. Our team will contact you soon.
                </p>
                <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="mt-6 rounded-lg bg-[#C5A46D] px-6 py-3 font-semibold text-black hover:bg-[#B18D56]"
                >
                    Submit Another Request
                </button>
            </div>
        );
    }
    return (
        <form
        onSubmit={handleSubmit}
        className="mt-6 space-y-4 border-t border-white/10 pt-6"
        >
            <div>
                <h3 className="text-xl font-bold text-[#C5A46D]">
                    Request a Booking
                </h3>
                <p className="mt-1 text-sm text-gray-400">
                    Fill in your event details to request this venue.
                </p>
            </div>
            <input
            type="text"
            name="fullName"
            placeholder="Your Full Name"
            value={formData.fullName}
            onChange={handleChange}
            className={inputClass}
            required
            />
            <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            className={inputClass}
            required
            />
            <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            className={inputClass}
            required
            />
            <select
            name="eventType"
            value={formData.eventType}
            onChange={handleChange}
            className={inputClass}
            required
            >
                <option value="">Select Event Type</option>
                <option value="Wedding">Wedding</option>
                <option value="Mehndi">Mehndi</option>
                <option value="Engagement">Engagement</option>
                <option value="Reception">Reception</option>
                <option value="Other">Other</option>
            </select>
            <div>
                <label className="mb-2 block text-sm text-gray-400">
                    Event Date
                </label>
                <input
                    type="date"
                    name="eventDate"
                    min={new Date().toISOString().split("T")[0]}
                    value={formData.eventDate}
                    onChange={handleChange}
                    className={inputClass}
                    required
                />
            </div>
            <input
            type="number"
            name="guests"
            placeholder="Expected Number of Guests"
            min="1"
            value={formData.guests}
            onChange={handleChange}
            className={inputClass}
            required
            />
            <textarea
            name="message"
            placeholder="Additional Requirements (Optional)"
            rows="3"
            value={formData.message}
            onChange={handleChange}
            className={inputClass}
            />
            <button
            type="submit"
            className="w-full rounded-lg bg-[#C5A46D] py-4 font-bold text-black transition hover:bg-[#B18D56]"
            >
                Submit Booking Request →
            </button>
        </form>
    );
}
