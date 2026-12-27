const features = [
  {
    icon: "✓",
    title: "Verified Wedding Venues",
    description:
      "Explore carefully verified wedding venues with reliable information and authentic details.",
  },
  {
    icon: "◇",
    title: "Transparent Pricing",
    description:
      "Compare venue packages and pricing upfront with no hidden surprises.",
  },
  {
    icon: "⚖",
    title: "Easy Venue Comparison",
    description:
      "Compare facilities, guest capacity, locations and prices to find your perfect venue.",
  },
  {
    icon: "♡",
    title: "Trusted Venue Partners",
    description:
      "Connect with trusted wedding venues and make your special day unforgettable.",
  },
];
export default function WhyChooseUs() 
{
  return (
    <section className="py-24 px-6 bg-[var(--background)]">
        <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
                <p className="text-[#C5A46D] tracking-[0.3em] text-sm font-semibold mb-4">
                    THE VENUEVAULT DIFFERENCE
                </p>
                <h2 className="text-4xl md:text-5xl font-bold mb-5">
                    Why Choose VenueVault?
                </h2>
                <p className="text-gray-500 max-w-2xl mx-auto text-lg">
                    Everything you need to discover, compare and find
                    the perfect wedding venue for your special day.
                </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
                {features.map((feature, index) => (
                <div
                key={index}
                className="group p-8 rounded-2xl border border-[#C5A46D]/20
                bg-black/[0.02] dark:bg-white/[0.02]
                hover:border-[#C5A46D]
                hover:-translate-y-2
                transition-all duration-300"
                >
                    <div className="w-14 h-14 rounded-xl bg-[#C5A46D]/15
                    flex items-center justify-center mb-7
                    text-[#C5A46D] text-3xl
                    group-hover:bg-[#C5A46D]
                    group-hover:text-white transition-all duration-300">
                        {feature.icon}
                    </div>
                    <h3 className="text-xl font-semibold mb-4">
                        {feature.title}
                    </h3>
                    <p className="text-gray-500 leading-7 text-sm">
                        {feature.description}
                    </p>
                </div>))}
            </div>
        </div>
    </section>);
}