import { NextResponse } from "next/server";
import { verifySession } from "@/lib/auth";
import prisma from "@/lib/prisma";

// UPDATE BOOKING STATUS
export async function PATCH(request, { params }) 
{
    try 
    {
        const isAuthenticated = await verifySession();

        if (!isAuthenticated) 
        {
            return NextResponse.json(
                { success: false, message: "Unauthorized access." },
                { status: 401 }
            );
        }
        const { id } = await params;
        const { status } = await request.json();

        const allowedStatuses = ["APPROVED", "REJECTED"];

        if (!allowedStatuses.includes(status)) 
        {
            return NextResponse.json(
                { success: false, message: "Invalid booking status." },
                { status: 400 }
            );
        }
        const booking = await prisma.booking.update({
            where: { id },
            data: { status },
        });
        return NextResponse.json(
        {
            success: true,
            message: `Booking ${status.toLowerCase()} successfully.`,
            booking,
        });
    } 
    catch (error) 
    {
        console.error("Booking update error:", error);

        return NextResponse.json(
            { success: false, message: "Unable to update booking." },
            { status: 500 }
        );
    }
}
// DELETE BOOKING
export async function DELETE(request, { params }) 
{
    try 
    {
        const isAuthenticated = await verifySession();

        if (!isAuthenticated) 
        {
            return NextResponse.json(
                { success: false, message: "Unauthorized access." },
                { status: 401 }
            );
        }
        const { id } = await params;

        await prisma.booking.delete(
        {
            where: { id },
        });
        return NextResponse.json(
        {
            success: true,
            message: "Booking deleted successfully.",
        });
    } 
    catch (error) 
    {
        console.error("Booking deletion error:", error);

        return NextResponse.json(
            { success: false, message: "Unable to delete booking." },
            { status: 500 }
        );
    }
}