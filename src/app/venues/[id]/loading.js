export default function Loading() 
{
    return 
    (
        <div className="min-h-screen bg-[#0B0B0B] flex items-center justify-center">
            <div className="text-center">
                <div className="w-12 h-12 border-4 border-[#C5A46D] border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-[#C5A46D] text-lg">
                    Loading Venue Details...
                </p>
            </div>
        </div>
    );
}