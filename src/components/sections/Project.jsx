import { RevealOnScroll } from "../RevealOnScroll"

export const Projects = ()=>{

    return <section id="projects" className="min-h-screen flex items-center justify-center py-20">
        <RevealOnScroll>
        <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
                Featured Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                 {/* Another Portfolio using JS */}
                <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition-all">
                    <h3 className="text-xl font-bold mb-2">Another Portfolio using JS</h3>
                    <p className="text-gray-400 mb-4">
                      A modern responsive portfolio built with HTML, CSS, and JavaScript — enhanced with smooth animations and dark/light mode for an engaging user experience."
                         </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                        {["JavaScript","Animation","CSS", "HTML"].map((tech, key) => (
                            <span key={key} className="bg-blue-500 text-white py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:text-blue-500 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
                                {tech}
                            </span>
                        ))}
                    </div>
                    <div className="flex justify-between items-center">
                    <a href="https://ahmadkhalil2131.github.io/My_Portfolio/" target="blank" className="text-blue-400 hover:text-blue-300 transition-colors my-4"> View Project → </a>
                    </div>
                </div>
                {/* Weather App */}
                <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition-all">
                    <h3 className="text-xl font-bold mb-2">Weather App</h3>
                    <p className="text-gray-400 mb-4">
                        A simple weather app that shows real-time updates with a clean and user-friendly design.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                        {["JavaScript", "Axios / Fetch API", "API Integration", "CSS", "HTML"].map((tech, key) => (
                            <span key={key} className="bg-blue-500 text-white py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:text-blue-500 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
                                {tech}
                            </span>
                        ))}
                    </div>
                    <div className="flex justify-between items-center">
                    <a href="https://ahmadkhalil2131.github.io/LiveWeather-WEB/" target="blank" className="text-blue-400 hover:text-blue-300 transition-colors my-4"> View Project → </a>
                    </div>
                </div>
                {/*Guess game  */}
                <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition-all">
                    <h3 className="text-xl font-bold mb-2">Guess Game</h3>
                    <p className="text-gray-400 mb-4">
                       A fun number guessing game built with HTML, CSS, and JavaScript where users try to guess the secret number.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                        {["JavaScript","CSS", "HTML"].map((tech, key) => (
                            <span key={key} className="bg-blue-500 text-white py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:text-blue-500 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
                                {tech}
                            </span>
                        ))}
                    </div>
                    <div className="flex justify-between items-center">
                    <a href="https://ahmadkhalil2131.github.io/Guess_game/" target="blank" className="text-blue-400 hover:text-blue-300 transition-colors my-4"> View Project → </a>
                    </div>
                </div>
                {/* Daraz Main Page clone */}
                <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition-all">
                    <h3 className="text-xl font-bold mb-2">Daraz Main Page Design</h3>
                    <p className="text-gray-400 mb-4">
                      Created a simple Daraz main page design using HTML, CSS with basic layout, navigation, product categories, and banners to represent an e-commerce homepage
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                        {["CSS", "HTML"].map((tech, key) => (
                            <span key={key} className="bg-blue-500 text-white py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:text-blue-500 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
                                {tech}
                            </span>
                        ))}
                    </div>
                    <div className="flex justify-between items-center">
                    <a href="https://ahmadkhalil2131.github.io/Daraz_mainpageClone/" target="blank" className="text-blue-400 hover:text-blue-300 transition-colors my-4"> View Project → </a>
                    </div>
                </div>
                {/* Figma Main Page Design */}
                <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition-all">
                    <h3 className="text-xl font-bold mb-2">E-commerce Web Page Design</h3>
                    <p className="text-gray-400 mb-4">
                       Developed a main page for an e-commerce website using HTML, CSS with product listings, categories, and a clean homepage design.
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                        {["CSS", "HTML"].map((tech, key) => (
                            <span key={key} className="bg-blue-500 text-white py-1 px-3 rounded-full text-sm hover:bg-blue-500/20 hover:text-blue-500 hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all">
                                {tech}
                            </span>
                        ))}
                    </div>
                    <div className="flex justify-between items-center">
                    <a href="https://ahmadkhalil2131.github.io/Figma_WebMainPage/" target="blank" className="text-blue-400 hover:text-blue-300 transition-colors my-4"> View Project → </a>
                    </div>
                </div>
            </div>
        </div>
        </RevealOnScroll>
    </section>

}