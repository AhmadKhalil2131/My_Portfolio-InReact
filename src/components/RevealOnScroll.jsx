import { useEffect, useRef } from "react"

export const RevealOnScroll = ({children}) => {
    const ref = useRef(null)

    useEffect(() => {
        if (!ref.current) return
        const el = ref.current

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    el.classList.add("visible", "opacity-100", "translate-y-0")
                    el.classList.remove("opacity-0", "-translate-y-5")
                } else {
                    // comment out the else-block if you want one-time reveal only
                    el.classList.remove("visible", "opacity-100", "translate-y-0")
                    el.classList.add("opacity-0", "-translate-y-5")
                }
            })
        }, { threshold: 0.2, rootMargin: "0px 0px -50px 0px" })

        observer.observe(el)
        return () => observer.disconnect()
    }, [])

    return (
        <div ref={ref} className="reveal opacity-0 -translate-y-5 transition-all duration-700">
            {children}
        </div>
    )
}