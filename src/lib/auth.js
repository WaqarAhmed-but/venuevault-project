import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const authSecret = process.env.AUTH_SECRET;

if (!authSecret || authSecret.length < 32) 
{
  throw new Error("AUTH_SECRET must be at least 32 characters long.");
}
const secret = new TextEncoder().encode(authSecret);

export async function createSession() 
{
  const token = await new SignJWT({ role: "admin" })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("8h")
    .sign(secret);

  const cookieStore = await cookies();

  cookieStore.set("venuevault_admin", token, 
    {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: 60 * 60 * 8,
    });
}
export async function verifySession() 
{
  const cookieStore = await cookies();
  const token = cookieStore.get("venuevault_admin")?.value;

  if (!token) return false;
  
  try 
  {
    const { payload } = await jwtVerify(token, secret);

    return payload.role === "admin";
  } 
  catch 
  {
    return false;
  }
}
export async function deleteSession() 
{
  const cookieStore = await cookies();

  cookieStore.delete("venuevault_admin");
}