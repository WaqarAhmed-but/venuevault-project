"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function BookingActions({ bookingId, status }) 
{
    const router = useRouter();

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function updateStatus(newStatus) 
    {
        setLoading(true);
        setError("");

        try 
        {
            const response = await fetch(`/api/admin/bookings/${bookingId}`, 
            {
                method: "PATCH",
                headers: 
                {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(
                {
                    status: newStatus,
                }),
            });
            const result = await response.json();

            if (!response.ok || !result.success) 
            {
                setError(result.message || "Unable to update booking.");
                return;
            }
            router.refresh();
        } 
        catch (error) 
        {
            setError("Something went wrong. Please try again.");

        } 
        finally 
        {
            setLoading(false);
        }
    }
    async function deleteBooking() 
    {
        const confirmed = window.confirm(
            "Are you sure you want to permanently delete this booking?"
        );
        if (!confirmed) return;

        setLoading(true);
        setError("");

        try 
        {
            const response = await fetch(`/api/admin/bookings/${bookingId}`, 
            {
                method: "DELETE",
            });
            const result = await response.json();

            if (!response.ok || !result.success) 
            {
                setError(result.message || "Unable to delete booking.");
                return;
            }
            router.refresh();

        } 
        catch (error) 
        {
            setError("Something went wrong. Please try again.");
        } 
        finally 
        {
            setLoading(false);
        }
    }
    return (
        <div className="flex min-w-[190px] flex-col gap-2">
            <div className="flex flex-wrap gap-2">
                {status === "PENDING" && (
                    <>
                        <button
                        onClick={() => updateStatus("APPROVED")}
                        disabled={loading}
                        className="rounded-md bg-green-500/15 px-3 py-2 text-xs font-medium text-green-400 transition hover:bg-green-500/25 disabled:opacity-50"
                        >
                            Approve
                        </button>
                        <button
                        onClick={() => updateStatus("REJECTED")}
                        disabled={loading}
                        className="rounded-md bg-red-500/15 px-3 py-2 text-xs font-medium text-red-400 transition hover:bg-red-500/25 disabled:opacity-50"
                        >
                            Reject
                        </button>
                    </>
                )}
                <button
                onClick={deleteBooking}
                disabled={loading}
                className="print:hidden rounded-lg border border-[#C5A46D]/30 px-5 py-3 text-sm font-semibold text-[#C5A46D] transition hover:bg-[#C5A46D]/10"
                >
                    Delete
                </button>
            </div>
            {loading && (
                <p className="text-xs text-gray-400">
                    Processing...
                </p>
            )}
            {error && (
                <p className="text-xs text-red-400">
                    {error}
                </p>
            )}
        </div>
    );
}