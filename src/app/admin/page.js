import { redirect } from "next/navigation";
import { verifySession } from "@/lib/auth";
import prisma from "@/lib/prisma";

export default async function AdminDashboardPage() 
{
    // Protect the dashboard
    const isAuthenticated = await verifySession();

    if (!isAuthenticated) 
    {
        redirect("/admin/login");
    }
    // Fetch booking statistics
    const 
    [
        totalBookings,
        pendingBookings,
        approvedBookings,
        rejectedBookings,
        recentBookings
    ] = await Promise.all([

        prisma.booking.count(),

        prisma.booking.count(
        {
            where: { status: "PENDING" }
        }),
        prisma.booking.count(
        {
            where: { status: "APPROVED" }
        }),
        prisma.booking.count(
        {
            where: { status: "REJECTED" }
        }),
        prisma.booking.findMany(
        {
            orderBy: { createdAt: "desc" },
            take: 8
        })
    ]);
    const statistics = [
        {
            title: "Total Bookings",
            value: totalBookings,
            color: "text-white"
        },
        {
            title: "Pending Bookings",
            value: pendingBookings,
            color: "text-yellow-400"
        },
        {
            title: "Approved Bookings",
            value: approvedBookings,
            color: "text-green-400"
        },
        {
            title: "Rejected Bookings",
            value: rejectedBookings,
            color: "text-red-400"
        }
    ];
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
                            Administration Dashboard
                        </p>
                    </div>
                    <div className="flex flex-wrap items-center gap-3">
                        <a
                        href="/admin/bookings"
                        className="rounded-lg border border-[#C5A46D]/30 px-4 py-2 text-sm text-[#C5A46D] transition hover:bg-[#C5A46D]/10"
                        >
                            Manage Bookings
                        </a>
                        <span className="rounded-lg border border-[#C5A46D]/30 px-4 py-2 text-sm text-[#C5A46D]">
                            Admin Portal
                        </span>
                        <form action="/api/admin/logout" method="POST">
                            <button
                            type="submit"
                            className="rounded-lg border border-red-500/30 px-4 py-2 text-sm text-red-400 transition hover:bg-red-500/10"
                            >
                                Logout
                            </button>
                        </form>
                    </div>
                </header>
                {/* Welcome */}
                <section className="mb-8">
                    <h2 className="text-2xl font-semibold text-white">
                        Dashboard Overview
                    </h2>
                    <p className="mt-2 text-gray-400">
                        Monitor and manage your venue booking requests.
                    </p>
                </section>
                {/* Statistics */}
                <section className="mb-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                    {statistics.map((item) => (
                        <div
                        key={item.title}
                        className="rounded-2xl border border-white/10 bg-[#1E1E1E] p-6"
                        >
                            <p className="text-sm text-gray-400">
                                {item.title}
                            </p>
                            <h3 className={`mt-4 text-4xl font-bold ${item.color}`}>
                                {item.value}
                            </h3>
                        </div>
                    ))}
                </section>
                {/* Recent Bookings */}
                <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#1E1E1E]">
                    <div className="border-b border-white/10 p-6">
                        <h2 className="text-xl font-semibold text-white">
                            Recent Booking Requests
                        </h2>
                        <p className="mt-1 text-sm text-gray-400">
                            Your latest customer booking requests.
                        </p>
                    </div>
                    {recentBookings.length === 0 ? (
                        <div className="p-10 text-center">
                            <p className="text-gray-400">
                                No booking requests found.
                            </p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="w-full text-left">
                                <thead className="bg-[#252525] text-sm text-gray-400">
                                    <tr>
                                        <th className="px-6 py-4">Customer</th>
                                        <th className="px-6 py-4">Venue</th>
                                        <th className="px-6 py-4">Event Date</th>
                                        <th className="px-6 py-4">Guests</th>
                                        <th className="px-6 py-4">Status</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentBookings.map((booking) => (
                                        <tr
                                        key={booking.id}
                                        className="border-t border-white/10 text-sm text-gray-300"
                                        >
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