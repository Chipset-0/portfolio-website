import { useEffect } from "react"

interface MobileMenuProps {
    menuOpen: boolean,
    setMenuOpen: (newState:boolean) => void
}

export default function MobileMenu({menuOpen, setMenuOpen}:MobileMenuProps) {

    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : ""
    }, [menuOpen])

    const handleLinkClick = () => {
        setMenuOpen(false)
    }

    return (
        <div className={`fixed top-0 left-0 w-full bg-[rgba(10,10,10,0.8)] z-40 flex flex-col items-center justify-center
                        transition-all duration-300 ease-in-out
                        ${menuOpen ? "h-screen opacity-100 pointer-events-auto" : "h-0 opacity-0 pointer-events-none"}
        `}>
            
            <button onClick={() => setMenuOpen(false)} className="absolute top-6 right-6 white text-3 focus:outline-none cursor-pointer"
                aria-label="Close Menu">
                &times;
            </button>

                <a 
                    href="#home" 
                    className={`text-2xl font-semibold text-white my-4 transform transition-transform duration-300
                                ${menuOpen ? "opacity-100 translate-y-0" : "oapcity-0 translate-y-5 "}`}
                    onClick={handleLinkClick}
                >
                    Home
                </a>
                <a 
                    href="#about" 
                    className={`text-2xl font-semibold text-white my-4 transform transition-transform duration-300
                                ${menuOpen ? "opacity-100 translate-y-0" : "oapcity-0 translate-y-5 "}`}
                    onClick={handleLinkClick}
                >
                    About
                </a>
                <a 
                    href="#projects" 
                    className={`text-2xl font-semibold text-white my-4 transform transition-transform duration-300
                                ${menuOpen ? "opacity-100 translate-y-0" : "oapcity-0 translate-y-5 "}`}
                    onClick={handleLinkClick}
                >
                    Projects
                </a>
                <a 
                    href="#contact" 
                    className={`text-2xl font-semibold text-white my-4 transform transition-transform duration-300
                                ${menuOpen ? "opacity-100 translate-y-0" : "oapcity-0 translate-y-5 "}`}
                    onClick={handleLinkClick}
                >
                    Contact
                </a>
        </div>
    )
}