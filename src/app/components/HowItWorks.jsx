const steps = [
  {
    number: "01",
    title: "Discover",
    description:
      "Explore beautiful wedding venues based on your location, budget and preferences.",
    icon: "⌕",
  },
  {
    number: "02",
    title: "Compare",
    description:
      "Compare venue facilities, pricing, guest capacity and ratings to find your perfect match.",
    icon: "◇",
  },
  {
    number: "03",
    title: "Book Your Venue",
    description:
      "Connect with your preferred venue and take the first step towards your dream celebration.",
    icon: "♡",
  },
];
export default function HowItWorks() 
{
  return (
    <section className="py-24 px-6 bg-[var(--background)]">
        <div className="max-w-7xl mx-auto">
            {/* Heading */}
            <div className="text-center mb-16">
                <p className="uppercase tracking-[4px] text-[#C5A46D] text-sm mb-4">
                    Simple & Effortless
                </p>
                <h2 className="text-4xl md:text-5xl font-semibold mb-5">
                    How VenueVault Works
                </h2>
                <p className="text-gray-500 max-w-2xl mx-auto">
                    Finding your dream wedding venue has never been easier.
                    Follow three simple steps to begin your journey.
                </p>
            </div>
            {/* Steps */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
                {steps.map((step, index) => (
                <div
                key={step.number}
                className="relative text-center p-10 rounded-2xl border border-[#C5A46D]/20 hover:border-[#C5A46D] hover:shadow-xl transition-all duration-500 group"
                >
                    {/* Number */}
                    <div className="absolute top-5 right-6 text-5xl font-bold text-[#C5A46D]/10">
                        {step.number}
                    </div>
                    {/* Icon */}
                    <div className="w-20 h-20 mx-auto mb-7 rounded-full bg-[#C5A46D]/10 flex items-center justify-center text-[#C5A46D] text-4xl group-hover:bg-[#C5A46D] group-hover:text-white transition-all duration-500">
                        {step.icon}
                    </div>
                    <h3 className="text-2xl font-semibold mb-4">
                        {step.title}
                    </h3>
                    <p className="text-gray-500 leading-7">
                        {step.description}
                    </p>
                </div>))}
            </div>
        </div>
    </section>);
}