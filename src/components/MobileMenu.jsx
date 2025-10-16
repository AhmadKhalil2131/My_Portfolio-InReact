import { useEffect } from "react"

export const MobileMenu =({menuOpen , setMenuOpen})=>{
     

    return (
        <>
            <div className={`fixed top-4 left-0 w-full bg-[rgba(10,10,10,0.8)] z-40 flex flex-col items-center justify-center
                transition-all duration-300 ease-in-out 
                ${
                    menuOpen ? "h-screen opacity-100 pointer-events-auto" : "h-0 opacity-0 pointer-events-none"
                }
            `}>
                <button onClick={()=> setMenuOpen(false)} className="absolute top-6 right-6 text-white text-3xl focus:outline-none cursor-pointer"
                    aria-label="close Menu">
                    &times;
                </button>

                <nav className="flex flex-col items-center gap-2 w-full px-6">
                    <a href="#home" onClick={()=> setMenuOpen(false)} className={`block w-full text-center text-2xl font-semibold text-white py-3 transform transition-transform duration-300 
                        ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}
                    `}>Home</a>
                    <a href="#about" onClick={()=> setMenuOpen(false)} className={`block w-full text-center text-2xl font-semibold text-white py-3 transform transition-transform duration-300 
                        ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}
                    `}>About</a>
                    <a href="#projects" onClick={()=> setMenuOpen(false)} className={`block w-full text-center text-2xl font-semibold text-white py-3 transform transition-transform duration-300 
                        ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}
                    `}>Projects</a>
                    <a href="#contact" onClick={()=> setMenuOpen(false)} className={`block w-full text-center text-2xl font-semibold text-white py-3 transform transition-transform duration-300 
                        ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"}
                    `}>Contact</a>
                </nav>
            </div>
        </>
    )

}