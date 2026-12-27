import Link from "next/link";
export default function SiteFooter() 
{
  return (
    <footer className="border-t border-[#C5A46D]/20 bg-[var(--background)]">
        <div className="max-w-7xl mx-auto px-6 py-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                {/* Brand */}
                <div>
                    <h2 className="text-3xl font-bold mb-5">
                        Venue<span className="text-[#C5A46D]">Vault</span>
                    </h2>
                    <p className="text-gray-500 leading-7 text-sm">
                        Discover extraordinary wedding venues and create
                        unforgettable memories. Find the perfect place
                        for your special day with VenueVault.
                    </p>
                    <div className="flex gap-3 mt-6">
                        {["Instagram", "Facebook", "LinkedIn"].map((social) => (
                        <a
                        key={social}
                        href="#"
                        aria-label={social}
                        className="w-10 h-10 rounded-full border border-[#C5A46D]/30
                        flex items-center justify-center text-[#C5A46D]
                        hover:bg-[#C5A46D] hover:text-white transition-all"
                        >
                            {social[0]}
                        </a>))}
                    </div>
                </div>
                {/* Quick Links */}
                <div>
                    <h3 className="font-semibold text-lg mb-6">
                        Quick Links
                    </h3>
                    <ul className="space-y-4 text-gray-500 text-sm">
                        <li><Link href="/" className="hover:text-[#C5A46D]">Home</Link></li>
                        <li><Link href="/venues" className="hover:text-[#C5A46D]">Venues</Link></li>
                        <li><Link href="/categories" className="hover:text-[#C5A46D]">Categories</Link></li>
                        <li><Link href="/about" className="hover:text-[#C5A46D]">About Us</Link></li>
                        <li><Link href="/contact" className="hover:text-[#C5A46D]">Contact</Link></li>
                    </ul>
                </div>
                {/* Categories */}
                <div>
                    <h3 className="font-semibold text-lg mb-6">
                        Venue Categories
                    </h3>
                    <ul className="space-y-4 text-gray-500 text-sm">
                        <li>Luxury Banquet Halls</li>
                        <li>Wedding Marquees</li>
                        <li>Outdoor Gardens</li>
                        <li>Farmhouses</li>
                        <li>Hotel Ballrooms</li>
                        <li>Destination Weddings</li>
                    </ul>
                </div>
                {/* Contact */}
                <div>
                    <h3 className="font-semibold text-lg mb-6">
                        Get In Touch
                    </h3>
                    <ul className="space-y-5 text-gray-500 text-sm">
                        <li>
                            <span className="text-[#C5A46D] block mb-1">Email</span>
                            support@venuevault.com
                        </li>
                        <li>
                            <span className="text-[#C5A46D] block mb-1">Location</span>
                            Pakistan
                        </li>
                        <li>
                            <span className="text-[#C5A46D] block mb-1">Website</span>
                            www.venuevault.com
                        </li>
                    </ul>
                </div>
            </div>
            {/* Bottom Footer */}
            <div className="border-t border-[#C5A46D]/20 mt-14 pt-8
            flex flex-col md:flex-row justify-between items-center gap-5">
                <p className="text-gray-500 text-sm text-center">
                    © 2026 VenueVault. All rights reserved.
                </p>
                <div className="flex gap-6 text-sm text-gray-500">
                    <Link href="/privacy" className="hover:text-[#C5A46D]">
                        Privacy Policy
                    </Link>
                    <Link href="/terms" className="hover:text-[#C5A46D]">
                        Terms & Conditions
                    </Link>
                </div>
            </div>
        </div>
    </footer>);
}