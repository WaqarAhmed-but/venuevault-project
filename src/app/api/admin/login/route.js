import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { createSession } from "@/lib/auth";

export async function POST(request) 
{
  try 
  {
        const { email, password } = await request.json();

        if (!email || !password) 
        {
            return NextResponse.json(
                { success: false, message: "Email and password are required." },
                { status: 400 }
            );
        }
        const adminEmail = process.env.ADMIN_EMAIL;
        const adminPasswordHash = process.env.ADMIN_PASSWORD_HASH;

        if (!adminEmail || !adminPasswordHash) 
        {
            console.error("Admin credentials are missing from environment variables.");

            return NextResponse.json(
                { success: false, message: "Admin login is not configured." },
                { status: 500 }
            );
        }
        if (email.trim().toLowerCase() !== adminEmail.toLowerCase()) 
        {
            return NextResponse.json(
                { success: false, message: "Invalid email or password." },
                { status: 401 }
            );
        }
        const passwordIsValid = await bcrypt.compare(
            password,
            adminPasswordHash
        );
        if (!passwordIsValid) 
        {
        return NextResponse.json(
            { success: false, message: "Invalid email or password." },
            { status: 401 }
        );
        }
        await createSession();

        return NextResponse.json(
        {
            success: true,
            message: "Login successful.",
        });
    } 
    catch (error) 
    {
        console.error("Admin login error:", error);

        return NextResponse.json(
            { success: false, message: "Unable to process login." },
            { status: 500 }
        );
    }
}