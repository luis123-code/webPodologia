import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import vectorSvg from "@/assets/Vector.svg";
import nombreLogo from "@/assets/nombreLogo.png";

const links = [
  { href: "#inicio", label: "Inicio" },
  { href: "#quienes-somos", label: "Quiénes somos" },
  { href: "#servicios", label: "Servicios" },
  { href: "#transformaciones", label: "Resultados" },
  { href: "#primera-visita", label: "Primera visita" },
  { href: "#testimonios", label: "Testimonios" },
  { href: "#sobre-nosotros", label: "Experiencia" },
  { href: "#estadisticas", label: "Estadísticas" },
  { href: "#contacto", label: "Contacto" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 640);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Close menu when clicking outside
  const handleOverlayClick = () => {
    setOpen(false);
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className={`container-max flex items-center px-4 md:px-8 lg:px-16 h-20 ${isMobile ? 'justify-center' : 'justify-between'}`}>
        {/* Logo - Desktop */}
        <a href="#inicio" className={`flex items-center gap-2 ${isMobile ? 'hidden' : 'flex'}`}>
          <img 
            src={vectorSvg} 
            alt="Zevallos FootCare" 
            className="h-8 w-auto" 
            style={{ filter: "brightness(0) saturate(100%) invert(47%) sepia(96%) saturate(1237%) hue-rotate(288deg) brightness(97%) contrast(101%)" }}
          />
          <span className="text-lg font-semibold text-[#22b4ad] hidden sm:block">Zevallos FootCare</span>
        </a>

        {/* Logo - Mobile (<640px) centered */}
        {isMobile && (
          <a href="#inicio" className="flex items-center justify-center">
            <img 
              src={nombreLogo} 
              alt="Zevallos FootCare" 
              className="h-10 w-auto object-contain" 
            />
          </a>
        )}

        {/* Desktop Links - Left aligned */}
        <div className="hidden lg:flex items-center gap-6">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="text-sm font-medium text-gray-700 hover:text-primary transition-colors font-inter"
            >
              {l.label}
            </a>
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          className={`lg:hidden text-gray-700 hover:text-primary transition-colors p-2 rounded-lg hover:bg-gray-100 ${isMobile ? 'absolute right-4' : ''}`}
          onClick={() => setOpen(!open)}
          aria-label="Menú"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu with Overlay */}
      <div 
        className={`lg:hidden fixed inset-0 top-20 bg-black/50 transition-opacity duration-300 ${open ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}
        onClick={handleOverlayClick}
      />
      
      <div 
        className={`lg:hidden fixed top-20 left-0 right-0 bg-white shadow-xl transition-all duration-300 transform ${open ? "translate-y-0 opacity-100" : "-translate-y-4 opacity-0 pointer-events-none"}`}
        style={{ maxHeight: "calc(100vh - 80px)", overflowY: "auto" }}
      >
        <div className="px-4 py-4 space-y-1">
          {links.map((l, index) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="flex items-center gap-3 px-4 py-3.5 rounded-xl text-gray-700 hover:text-primary hover:bg-[#22b4ad]/5 transition-all duration-200 font-medium font-inter"
              style={{ 
                transitionDelay: open ? `${index * 50}ms` : "0ms",
                opacity: open ? 1 : 0,
                transform: open ? "translateX(0)" : "translateX(-10px)"
              }}
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#22b4ad] opacity-60"></span>
              {l.label}
            </a>
          ))}
        </div>
        
        {/* Contact CTA in mobile menu */}
        <div className="px-4 pb-6 pt-2">
          <a 
            href="#contacto"
            onClick={() => setOpen(false)}
            className="flex items-center justify-center gap-2 w-full py-3.5 bg-[#22b4ad] text-white rounded-xl font-semibold shadow-lg shadow-[#22b4ad]/20 hover:shadow-xl hover:shadow-[#22b4ad]/30 transition-all duration-200"
          >
            <span>Agendar cita</span>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="5" y1="12" x2="19" y2="12"></line>
              <polyline points="12 5 19 12 12 19"></polyline>
            </svg>
          </a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
