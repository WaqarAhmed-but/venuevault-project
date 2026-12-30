import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth";
import prisma from "@/lib/prisma";
import BookingActions from "../../components/BookingActions";
import Link from "next/link";

export default async function AllBookingsPage() 
{
    // Verify admin authentication
    const isAuthenticated = await verifySession();

    if (!isAuthenticated) 
    {
        redirect("/admin/login");
    }
    // Fetch all bookings from database
    const bookings = await prisma.booking.findMany(
    {
        orderBy: 
        {
            createdAt: "desc"
        }
    });
    return (
        <main className="min-h-screen bg-[#121212] p-6 md:p-10">
            <div className="mx-auto max-w-7xl">
                {/* Header */}
                <header className="mb-10 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-[#C5A46D]">
                            VenueVault
                        </h1>
                        <p className="mt-2 text-gray-400">
                            Booking Management
                        </p>
                    </div>
                    <a
                    href="/admin"
                    className="rounded-lg border border-[#C5A46D]/30 px-4 py-2 text-sm text-[#C5A46D] transition hover:bg-[#C5A46D]/10"
                    >
                        Back to Dashboard
                    </a>
                </header>
                {/* Page Heading */}
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-white">
                        All Bookings
                    </h2>
                    <p className="mt-2 text-gray-400">
                        Manage all customer booking requests.
                    </p>
                </section>
                {/* Booking Count */}
                <div className="mb-6 rounded-xl border border-white/10 bg-[#1E1E1E] p-5">
                    <p className="text-sm text-gray-400">
                        Total Booking Requests
                    </p>
                    <h3 className="mt-2 text-3xl font-bold text-[#C5A46D]">
                        {bookings.length}
                    </h3>
                </div>
                {/* Bookings Table */}
                <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#1E1E1E]">
                    {bookings.length === 0 ? (
                        <div className="p-12 text-center">
                            <h3 className="text-xl font-semibold text-white">
                                No Bookings Found
                            </h3>
                            <p className="mt-2 text-gray-400">
                                Customer booking requests will appear here.
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-[#252525] text-sm text-gray-400">
                                    <tr>
                                        <th className="px-6 py-4">Booking ID</th>
                                        <th className="px-6 py-4">Customer</th>
                                        <th className="px-6 py-4">Venue</th>
                                        <th className="px-6 py-4">Event Date</th>
                                        <th className="px-6 py-4">Guests</th>
                                        <th className="px-6 py-4">Status</th>
                                        <th className="px-6 py-4">Actions</th>
                                        <th className="px-6 py-4">Details</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {bookings.map((booking) => (
                                        <tr
                                        key={booking.id}
                                        className="border-t border-white/10 text-sm text-gray-300 transition hover:bg-white/[0.03]"
                                        >
                                            <td className="px-6 py-4 text-[#C5A46D]">
                                                {booking.bookingCode}
                                            </td>
                                            <td className="px-6 py-4">
                                                {booking.fullName}
                                            </td>
                                            <td className="px-6 py-4">
                                                {booking.venueName}
                                            </td>
                                            <td className="px-6 py-4">
                                                {new Date(booking.eventDate).toLocaleDateString("en-GB")}
                                            </td>
                                            <td className="px-6 py-4">
                                                {booking.guestCount}
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className="rounded-full bg-[#C5A46D]/10 px-3 py-1 text-xs text-[#C5A46D]">
                                                    {booking.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4">
                                                <BookingActions
                                                bookingId={booking.id}
                                                status={booking.status}
                                                />
                                            </td>
                                            <td className="px-6 py-4">
                                                <Link
                                                href={`/admin/bookings/${booking.id}`}
                                                className="whitespace-nowrap rounded-md border border-[#C5A46D]/30 px-3 py-2 text-xs font-medium text-[#C5A46D] transition hover:bg-[#C5A46D]/10"
                                                >
                                                    View Details
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </section>
                <footer className="mt-8 text-center text-xs text-gray-500">
                    © 2026 VenueVault. All rights reserved.
                </footer>
            </div>
        </main>
    );
}