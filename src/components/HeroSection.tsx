import { useEffect, useState } from "react";
import heroDoctorImg from "@/assets/hero-podologia.jpg";
import hero2Img from "@/assets/hero-2.jpg";
import hero3Img from "@/assets/hero-3.jpg";
import vectorSvg from "@/assets/Vector.svg";
import logoPrincipal from "@/assets/logoPrincipal.png";
import { usePlantilla } from "@/contexts/PlantillaContext";

const HeroSection = () => {
  const { titulosSubtitulos, galeriaPanel } = usePlantilla();
  const [isVisible, setIsVisible] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  const panelImages = galeriaPanel.length >= 3
    ? galeriaPanel.slice(0, 3)
    : [heroDoctorImg, hero2Img, hero3Img];

  const heroSlides = [
    {
      image: panelImages[0],
      title: "Cuidado Podológico Profesional",
      description: "Atención podológica profesional y personalizada en la comodidad de tu hogar. Cuidado experto para tus pies sin salir de casa."
    },
    {
      image: panelImages[1],
      title: titulosSubtitulos[0]?.titulo || "Tratamientos Especializados",
      description: titulosSubtitulos[0]?.subtitulo || "Tratamientos especializados para uñas encarnadas, callosidades y hongos con tecnología de punta."
    },
    {
      image: panelImages[2],
      title: "Servicio a Domicilio",
      description: "Servicio a domicilio con profesionales certificados y más de 8 años de experiencia en podología."
    }
  ];

  useEffect(() => {
    setIsVisible(true);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      if (!isAnimating) {
        setIsAnimating(true);
        setTimeout(() => {
          setCurrentImageIndex((prevIndex) => (prevIndex + 1) % heroSlides.length);
          setTimeout(() => setIsAnimating(false), 50);
        }, 500);
      }
    }, 5000); // Cambia imagen cada 5 segundos

    return () => clearInterval(interval);
  }, [isAnimating]);

  const goToSlide = (index: number) => {
    if (index === currentImageIndex || isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentImageIndex(index);
      setTimeout(() => setIsAnimating(false), 50);
    }, 500);
  };

  const nextSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroSlides.length);
      setTimeout(() => setIsAnimating(false), 50);
    }, 500);
  };

  const prevSlide = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setCurrentImageIndex((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);
      setTimeout(() => setIsAnimating(false), 50);
    }, 500);
  };

  return (
    <section id="inicio" className="relative min-h-screen w-full bg-white overflow-hidden">
      {/* Imagen de fondo completa con carrusel */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        {heroSlides.map((slide, index) => (
          <img
            key={index}
            src={slide.image}
            alt={`Podóloga tratando paciente ${index + 1}`}
            className={`w-full h-full object-cover object-center absolute inset-0 transition-all duration-1000 ease-in-out ${
              index === currentImageIndex 
                ? 'translate-x-0 opacity-100' 
                : index === (currentImageIndex - 1 + heroSlides.length) % heroSlides.length
                ? 'translate-x-full opacity-0'
                : '-translate-x-full opacity-0'
            }`}
          />
        ))}
      </div>

      {/* Overlay blanco para legibilidad del texto */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/4
      0 to-transparent" />

      {/* Contenedor de texto superpuesto - parte visible y parte fuera de vista */}
      <div className="relative z-10 h-screen flex flex-col justify-center px-6 sm:px-12 lg:px-20 xl:px-32 overflow-hidden">
        <div className={`max-w transition-all duration-1000 ease-out ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-20'}`}>
          {/* Logo principal - solo en el primer slide style={{ filter: 'invert(0.5) sepia(0.5) saturate(5) hue-rotate(263deg)' }} */}
          {currentImageIndex === 0 && (
            <img
              src={logoPrincipal}
              alt="PODOCOR Logo"
              className="w-56 sm:w-64 md:w-72 lg:w-80 xl:w-96 mb-6 drop-shadow-2xl hover:scale-105 transition-transform duration-300 animate-slide-in"
              
            />
          )}

          {/* Título informativo - solo en slides 2 y 3 */}
          {currentImageIndex !== 0 && (
            <h2 
              key={`title-${currentImageIndex}`}
              className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6 animate-slide-in"
            >
              {heroSlides[currentImageIndex].title}
            </h2>
          )}

          {/* Description - parte visible */}
          <p 
            key={currentImageIndex}
            className="font-inter text-foreground/70 text-base sm:text-lg lg:text-xl max-w-lg mb-8 leading-relaxed animate-slide-in"
          >
            {heroSlides[currentImageIndex].description}
          </p>

          {/* CTA Button - Green */}
          <a
            href="https://wa.me/51981736880?text=Hola,%20quiero%20reservar%20una%20cita"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 bg-primary hover:brightness-110 text-white px-8 py-4 rounded-md font-semibold text-base sm:text-lg transition-all duration-300 shadow-lg hover:shadow-xl w-fit"
          >
            Reservar cita
          </a>
        </div>

        {/* Blur effect en el borde inferior del contenido visible */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-white via-white/80 to-transparent blur-sm" />

        {/* Navigation Arrows - Hidden on mobile */}
        <button
          onClick={prevSlide}
          className="hidden sm:flex absolute left-4 sm:left-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/80 hover:bg-white backdrop-blur-sm shadow-lg items-center justify-center transition-all duration-300 hover:scale-110 group"
          aria-label="Imagen anterior"
        >
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            className="text-gray-700 group-hover:text-primary transition-colors"
          >
            <polyline points="15,18 9,12 15,6" />
          </svg>
        </button>

        <button
          onClick={nextSlide}
          className="hidden sm:flex absolute right-4 sm:right-8 top-1/2 -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-white/80 hover:bg-white backdrop-blur-sm shadow-lg items-center justify-center transition-all duration-300 hover:scale-110 group"
          aria-label="Siguiente imagen"
        >
          <svg 
            width="24" 
            height="24" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            strokeWidth="2" 
            strokeLinecap="round" 
            strokeLinejoin="round"
            className="text-gray-700 group-hover:text-primary transition-colors"
          >
            <polyline points="9,18 15,12 9,6" />
          </svg>
        </button>

        {/* Dots Indicator - Hidden on mobile */}
        <div className="hidden sm:flex absolute bottom-8 left-1/2 -translate-x-1/2 z-20 items-center gap-3">
          {heroSlides.map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentImageIndex 
                  ? 'bg-primary w-8' 
                  : 'bg-gray-400/50 hover:bg-gray-400'
              }`}
              aria-label={`Ir a slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
