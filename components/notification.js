'use client'
export default function Notification() {
    return (<div className="fixed bottom-5 right-5 z-[1000] transition-all duration-300">
        <div
            className="flex items-center p-4 rounded-lg text-white font-semibold shadow-2xl border-l-8 bg-green-500 border-green-700"
            role="alert"
        >
            <span className="text-2xl mr-3">✅</span>
            Məhsul səbətə uğurla əlavə edildi!
        </div>
    </div>
    )
}
