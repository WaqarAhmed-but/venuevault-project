import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";

export async function POST(request) 
{
  try {
    const data = await request.json();

    const {
      venueId,
      venueName,
      fullName,
      phone,
      email,
      eventType,
      eventDate,
      guestCount,
      message,
    } = data;

    if (
      !venueId ||
      !venueName ||
      !fullName ||
      !phone ||
      !email ||
      !eventType ||
      !eventDate ||
      !guestCount
    ) {
      return NextResponse.json(
        { success: false, message: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (!Number.isInteger(Number(guestCount)) || Number(guestCount) <= 0) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid guest count." },
        { status: 400 }
      );
    }

    const parsedDate = new Date(eventDate);

    if (Number.isNaN(parsedDate.getTime())) {
      return NextResponse.json(
        { success: false, message: "Please enter a valid event date." },
        { status: 400 }
      );
    }

    if (parsedDate < new Date(new Date().setHours(0, 0, 0, 0))) {
      return NextResponse.json(
        { success: false, message: "Event date cannot be in the past." },
        { status: 400 }
      );
    }

    const booking = await prisma.booking.create({
      data: {
        bookingCode: `VV-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        venueId: String(venueId),
        venueName,
        fullName,
        phone,
        email,
        eventType,
        eventDate: parsedDate,
        guestCount: Number(guestCount),
        message: message || null,
      },
    });

    return NextResponse.json(
      {
        success: true,
        message: "Booking request saved successfully!",
        booking,
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Booking API error:", error);

    return NextResponse.json(
      { success: false, message: "Unable to save booking request." },
      { status: 500 }
    );
  }
}