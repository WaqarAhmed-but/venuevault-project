"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() 
{
    const router = useRouter();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleLogin(event) 
    {
        event.preventDefault();
        setError("");
        setLoading(true);
        try 
        {
            const response = await fetch("/api/admin/login", 
            {
                method: "POST",
                headers: 
                {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(
                {
                    email,
                    password,
                }),
            });
            const result = await response.json();

            if (!response.ok || !result.success) 
            {
                setError(result.message || "Login failed.");
                return;
            }
            router.push("/admin");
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
        <main className="flex min-h-screen items-center justify-center bg-[#121212] px-4">
            <div className="w-full max-w-md rounded-2xl border border-[#C5A46D]/30 bg-[#1E1E1E] p-8 shadow-2xl">
                <div className="mb-8 text-center">
                    <h1 className="text-3xl font-bold text-[#C5A46D]">
                        VenueVault
                    </h1>
                    <p className="mt-2 text-gray-400">
                        Administration Portal
                    </p>
                </div>
                <h2 className="mb-6 text-center text-2xl font-semibold text-white">
                    Admin Login
                </h2>
                <form onSubmit={handleLogin} className="space-y-5">
                    <div>
                        <label className="mb-2 block text-sm text-gray-300">
                            Email Address
                        </label>
                        <input
                        type="email"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        placeholder="Enter admin email"
                        className="w-full rounded-lg border border-white/10 bg-[#252525] px-4 py-3 text-white outline-none focus:border-[#C5A46D]"
                        required
                        />
                    </div>
                    <div>
                        <label className="mb-2 block text-sm text-gray-300">
                            Password
                        </label>
                        <input
                        type="password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        placeholder="Enter password"
                        className="w-full rounded-lg border border-white/10 bg-[#252525] px-4 py-3 text-white outline-none focus:border-[#C5A46D]"
                        required
                        />
                    </div>
                    {
                    error && (
                        <p className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-sm text-red-400">
                            {error}
                        </p>
                    )}
                    <button
                    type="submit"
                    disabled={loading}
                    className="w-full rounded-lg bg-[#C5A46D] py-3 font-bold text-black transition hover:bg-[#B18D56] disabled:cursor-not-allowed disabled:opacity-60"
                    >
                        {loading ? "Signing In..." : "Sign In"}
                    </button>
                </form>
                <p className="mt-6 text-center text-xs text-gray-500">
                    © 2026 VenueVault. Admin access only.
                </p>
            </div>
        </main>
    );
}