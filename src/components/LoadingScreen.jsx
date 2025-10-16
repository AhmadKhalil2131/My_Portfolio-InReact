import { useEffect, useState } from "react"

export const LoadingScreen = ({ onComplete, duration = 1600 }) => {
    const [text, setText] = useState("")
    const [progress, setProgress] = useState(0)
    const [visible, setVisible] = useState(true)
    const fullText = "Welcome to my PORTFOLIO"

    useEffect(() => {
        let typingIndex = 0
        let rafId = 0
        let start = null
        const totalTypingTime = Math.max(700, fullText.length * 70) // ms
        const startTime = performance.now()

        // typing effect using requestAnimationFrame for smooth timing
        const tick = (now) => {
            if (!start) start = now
            const elapsed = now - start
            const pct = Math.min(1, elapsed / totalTypingTime)
            const chars = Math.floor(pct * fullText.length)
            setText(fullText.slice(0, chars))
            // smooth progress interpolation (ease-out)
            const eased = 1 - Math.pow(1 - pct, 2)
            setProgress(Math.round(eased * 100))
            if (pct < 1) {
                rafId = requestAnimationFrame(tick)
            } else {
                setText(fullText)
                setProgress(100)
                // keep visible a bit, then fade out
                setTimeout(() => {
                    setVisible(false)
                    // wait for fade-out animation then call onComplete
                    setTimeout(() => onComplete && onComplete(), 450)
                }, duration)
            }
        }
        rafId = requestAnimationFrame(tick)
        return () => cancelAnimationFrame(rafId)
    }, [fullText, duration, onComplete])

    // lock body scroll while loader visible to avoid content jumps
    useEffect(() => {
        const prev = document.body.style.overflow
        if (visible) document.body.style.overflow = "hidden"
        else document.body.style.overflow = prev || ""
        return () => { document.body.style.overflow = prev || "" }
    }, [visible])

    if (!visible && progress === 100) {
        // keep component mounted until parent removes it via onComplete
    }

    return (
        <div
            role="status"
            aria-live="polite"
            aria-hidden={!visible}
            className={`fixed inset-0 z-50 flex items-center justify-center bg-black/90 text-gray-100 transition-opacity duration-500
                ${visible ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        >
            <style>{`
                @keyframes gradientShift {
                    0% { background-position: 0% 50% }
                    50% { background-position: 100% 50% }
                    100% { background-position: 0% 50% }
                }
                @keyframes spinTail {
                    0% { transform: rotate(0deg) }
                    100% { transform: rotate(360deg) }
                }
            `}</style>

            <div className="flex flex-col items-center gap-6 px-6">
                <div className="flex items-center gap-4">
                    <div
                        className="w-12 h-12 rounded-full border-4 border-gray-800 border-t-blue-400 shadow-[0_6px_18px_rgba(59,130,246,0.25)]"
                        style={{ animation: "spinTail 1s linear infinite" }}
                        aria-hidden
                    />
                    <div className="text-2xl md:text-4xl font-mono font-bold whitespace-nowrap">
                        <span
                            className="bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-cyan-300 to-indigo-400"
                            style={{ backgroundSize: "200% 200%", animation: "gradientShift 3s ease infinite" }}
                        >
                            {text}
                        </span>
                        <span className="ml-1 inline-block animate-pulse">|</span>
                    </div>
                </div>

                <div className="w-[260px] md:w-[360px]">
                    <div className="w-full h-2 bg-gray-800 rounded overflow-hidden">
                        <div
                            className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 shadow-[0_0_18px_rgba(59,130,246,0.35)] transition-all duration-300"
                            style={{ width: `${progress}%` }}
                        />
                    </div>
                    <div className="flex justify-between text-xs text-gray-400 mt-2">
                        <span>{progress}%</span>
                        <span>Loading…</span>
                    </div>
                </div>
            </div>
        </div>
    )
}