"use client";

export default function PrintButton() 
{
    function handlePrint() 
    {
        window.print();
    }
    return (
        <button
        onClick={handlePrint}
        className="no-print rounded-lg border border-[#C5A46D]/30 px-5 py-3 text-sm font-semibold text-[#C5A46D] transition hover:bg-[#C5A46D]/10"
        >
            🖨️ Print Booking
        </button>
    );
}