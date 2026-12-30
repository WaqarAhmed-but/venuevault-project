import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { verifySession } from "@/lib/auth";
import prisma from "@/lib/prisma";
import BookingActions from "../../../components/BookingActions";
import PrintButton from "../../../components/PrintButton";

export default async function BookingDetailsPage({ params }) 
{
    // Verify admin authentication
    const isAuthenticated = await verifySession();

    if (!isAuthenticated) 
    {
        redirect("/admin/login");
    }
    // Get booking ID from URL
    const { id } = await params;

    // Find booking in database
    const booking = await prisma.booking.findUnique(
    {
        where: { id },
    });
    if (!booking) 
    {
        notFound();
    }
    // Prepare phone number for WhatsApp and calling
    const phoneDigits = booking.phone.replace(/\D/g, "");

    const internationalPhone = phoneDigits.startsWith("0")
        ? `92${phoneDigits.slice(1)}`
        : phoneDigits;
    const details = 
    [
        ["Booking ID", booking.bookingCode],
        ["Customer Name", booking.fullName],
        ["Phone Number", booking.phone],
        ["Email Address", booking.email],
        ["Venue", booking.venueName],
        ["Event Type", booking.eventType],
        ["Event Date", new Date(booking.eventDate).toLocaleDateString("en-GB")],
        ["Number of Guests", booking.guestCount],
        ["Booking Status", booking.status],
        ["Submitted On", new Date(booking.createdAt).toLocaleString("en-GB")],
    ];
    return (
        <main className="min-h-screen bg-[#121212] p-6 md:p-10">
            <div className="mx-auto max-w-5xl">
                {/* Header */}
                <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-[#C5A46D]">
                            VenueVault
                        </h1>
                        <p className="mt-2 text-gray-400">
                            Booking Details
                        </p>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        <PrintButton />
                        <Link
                        href="/admin/bookings"
                        className="no-print rounded-lg border border-[#C5A46D]/30 bg-transparent px-5 py-3 text-sm font-semibold !text-[#C5A46D] transition hover:bg-[#C5A46D]/10"
                        >
                            Back to Bookings
                        </Link>
                    </div>
                </header>
                {/* Booking Information */}
                <section className="rounded-2xl border border-white/10 bg-[#1E1E1E] p-6 md:p-8">
                    <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                        <div>
                            <h2 className="text-2xl font-semibold text-white">
                                Booking Information
                            </h2>
                            <p className="mt-2 text-sm text-gray-400">
                                Complete information submitted by the customer.
                            </p>
                        </div>
                        <span className="rounded-full bg-[#C5A46D]/10 px-4 py-2 text-sm text-[#C5A46D]">
                            {booking.status}
                        </span>
                    </div>
                    {/* Details Grid */}
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        {details.map(([label, value]) => (
                            <div
                            key={label}
                            className="rounded-xl border border-white/10 bg-[#252525] p-5"
                            >
                                <p className="text-sm text-gray-400">
                                    {label}
                                </p>
                                <p className="mt-2 break-words font-medium text-white">
                                    {value}
                                </p>
                            </div>
                        ))}
                    </div>
                    {/* Customer Contact Actions */}
                    <div className="print:hidden flex flex-wrap gap-3">
                        <a
                        href={`tel:+${internationalPhone}`}
                        className="rounded-lg bg-green-500/15 px-5 py-3 text-sm font-semibold text-green-400 transition hover:bg-green-500/25"
                        >
                            📞 Call Customer
                        </a>
                        <a
                        href={`https://wa.me/${internationalPhone}?text=${encodeURIComponent(
                        `Hello ${booking.fullName}, regarding your VenueVault booking ${booking.bookingCode}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="rounded-lg bg-emerald-500/15 px-5 py-3 text-sm font-semibold text-emerald-400 transition hover:bg-emerald-500/25"
                        >
                            💬 WhatsApp Customer
                        </a>
                    </div>
                    {/* Customer Message */}
                    <div className="mt-6 rounded-xl border border-white/10 bg-[#252525] p-5">
                        <h3 className="text-sm text-gray-400">
                            Customer Message
                        </h3>
                        <p className="mt-3 whitespace-pre-wrap text-white">
                            {booking.message || "No additional message provided."}
                        </p>
                    </div>
                    {/* Booking Actions */}
                    <div className="print:hidden mt-8 border-t border-white/10 pt-6">
                        <h3 className="mb-4 text-lg font-semibold text-white">
                            Manage Booking
                        </h3>
                        <BookingActions
                        bookingId={booking.id}
                        status={booking.status}
                        />
                    </div>
                </section>
                <footer className="mt-8 text-center text-xs text-gray-500">
                    © 2026 VenueVault. All rights reserved.
                </footer>
            </div>
        </main>
    );
}