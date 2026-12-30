import { NextResponse } from "next/server";
import { deleteSession } from "@/lib/auth";

export async function POST(request) 
{
    try 
    {
        await deleteSession();

        return NextResponse.redirect(
            new URL("/admin/login", request.url),
            { status: 303 }
        );
    } 
    catch (error) 
    {
        console.error("Admin logout error:", error);

        return NextResponse.json(
            {
                success: false,
                message: "Unable to log out.",
            },
            { status: 500 }
        );
    }
}