import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useEffect, useState } from "react";

const testimonios = [
  {
    initials: "MG",
    name: "María García",
    location: "Lima, Miraflores",
    badge: "Uña encarnada",
    text: "Excelente atención. Me solucionaron un problema de uñas encarnadas que llevaba meses. Muy profesionales y cuidadosos."
  },
  {
    initials: "CM",
    name: "Carlos Mendoza",
    location: "Lima, San Isidro",
    badge: "Podología general",
    text: "El mejor servicio de podología que he encontrado. Equipos modernos y resultados visibles desde la primera sesión."
  },
  {
    initials: "AL",
    name: "Ana Lucía Torres",
    location: "Lima, Surco",
    badge: "Hongos en uñas",
    text: "Tenía hongos en las uñas y después de varias sesiones mi pie se ve completamente sano. ¡Totalmente recomendado!"
  },
  {
    initials: "LP",
    name: "Luis Paredes",
    location: "Lima, San Borja",
    badge: "Pie diabético",
    text: "El seguimiento mensual para mi pie diabético me da tranquilidad. Son puntuales, meticulosos y explican cada tratamiento."
  },
  {
    initials: "RF",
    name: "Rosa Fernández",
    location: "Lima, La Molina",
    badge: "Callosidades",
    text: "Por fin puedo caminar sin dolor. El servicio a domicilio es perfecto para mi mamá que ya no se desplaza con facilidad."
  },
  {
    initials: "JH",
    name: "Jorge Huamán",
    location: "Lima, Surco",
    badge: "Onicomicosis",
    text: "Llevaba años con hongos en las uñas y en pocas sesiones noté la diferencia. Me dieron recomendaciones claras para cuidarme en casa."
  },
  {
    initials: "CV",
    name: "Carmen Vásquez",
    location: "Lima, Miraflores",
    badge: "Uñas encarnadas",
    text: "Atención impecable desde la reserva hasta la visita. La podóloga fue muy amable y resolvió mi molestia en minutos."
  },
  {
    initials: "DR",
    name: "Diego Rojas",
    location: "Lima, San Isidro",
    badge: "Pie de atleta",
    text: "Rápido, profesional y sin salir de casa. Mi pie de atleta desapareció en dos sesiones. Totalmente recomendable."
  }
];

const trustIndicators = [
  "Atención verificada",
  "Reseñas reales",
  "100% a domicilio"
];

const StarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="#f5a623">
    <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
  </svg>
);

const DotIcon = () => (
  <svg width="8" height="8" viewBox="0 0 8 8" fill="#22b4ad">
    <circle cx="4" cy="4" r="4" />
  </svg>
);

const QuoteIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="#22b4ad">
    <path d="M14.017 21v-7.391c0-5.704 3.731-9.391 9.391-9.391 1.5 0 3 .5 3 2.5 0 2-1.5 2.5-3 2.5-3 0-4.5 1.5-4.5 4.5v6.791h-5.891zm-14 0v-7.391c0-5.704 3.731-9.391 9.391-9.391 1.5 0 3 .5 3 2.5 0 2-1.5 2.5-3 2.5-3 0-4.5 1.5-4.5 4.5v6.791h-5.891z" />
  </svg>
);

const Testimonios = () => {
  const { ref, visible } = useScrollReveal(0.25);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  const [isMobile, setIsMobile] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const maxIndex = Math.max(0, testimonios.length - itemsPerView);

  useEffect(() => {
    const update = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      setItemsPerView(mobile ? 1 : 3);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (currentIndex > maxIndex) setCurrentIndex(maxIndex);
  }, [itemsPerView, maxIndex]);

  useEffect(() => {
    if (!visible || isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(interval);
  }, [visible, maxIndex, isPaused]);

  const nextSlide = () => setCurrentIndex((prev) => Math.min(prev + 1, maxIndex));
  const prevSlide = () => setCurrentIndex((prev) => Math.max(prev - 1, 0));
  const goToSlide = (index: number) => setCurrentIndex(Math.min(index, maxIndex));

  return (
    <section id="testimonios" style={{ padding: "80px 0", backgroundColor: "#ffffff" }} ref={ref}>
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "0 24px" }}>
        {/* Separator Line */}
        <div className="w-full h-0.5 bg-gradient-to-r from-gray-200 via-[#22b4ad]/30 to-gray-200 mb-8" />

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          {/* Eyebrow with Icon */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              marginBottom: "12px",
              transition: "all 0.6s ease",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)"
            }}
          >
            <QuoteIcon />
            <p
              style={{
                fontSize: "12px",
                fontWeight: 600,
                color: "#22b4ad",
                textTransform: "uppercase",
                letterSpacing: "3px",
                margin: 0
              }}
            >
              TESTIMONIOS
            </p>
          </div>

          {/* Title - Large */}
          <h2
            style={{
              fontSize: "clamp(26px, 5vw, 40px)",
              fontWeight: 500,
              color: "#1a1a2e",
              margin: "0 0 8px 0",
              lineHeight: 1.3,
              transition: "all 0.6s ease 0.1s",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)"
            }}
          >
            Lo que dicen nuestros pacientes
          </h2>

          {/* Subtitle */}
          <p
            style={{
              fontSize: "14px",
              color: "#64748b",
              marginBottom: "20px",
              transition: "all 0.6s ease 0.2s",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)"
            }}
          >
            Más de 735 personas ya confiaron en nosotros
          </p>

          {/* Trust Indicators */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "24px",
              flexWrap: "wrap",
              transition: "all 0.6s ease 0.3s",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)"
            }}
          >
            {trustIndicators.map((indicator, index) => (
              <div
                key={index}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  fontSize: "13px",
                  color: "#4a4a5a"
                }}
              >
                <DotIcon />
                <span>{indicator}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Carousel */}
        <div
          style={{ position: "relative", marginBottom: "40px" }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Navigation Arrows - Desktop */}
          {!isMobile && (
            <>
              <button
                onClick={prevSlide}
                disabled={currentIndex === 0}
                aria-label="Anterior"
                style={{
                  position: "absolute",
                  left: "-48px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  zIndex: 10,
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  border: "none",
                  backgroundColor: currentIndex === 0 ? "#f1f5f9" : "#ffffff",
                  color: currentIndex === 0 ? "#94a3b8" : "#22b4ad",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  cursor: currentIndex === 0 ? "default" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.3s ease"
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="15,18 9,12 15,6" />
                </svg>
              </button>

              <button
                onClick={nextSlide}
                disabled={currentIndex >= maxIndex}
                aria-label="Siguiente"
                style={{
                  position: "absolute",
                  right: "-48px",
                  top: "50%",
                  transform: "translateY(-50%)",
                  zIndex: 10,
                  width: "40px",
                  height: "40px",
                  borderRadius: "50%",
                  border: "none",
                  backgroundColor: currentIndex >= maxIndex ? "#f1f5f9" : "#ffffff",
                  color: currentIndex >= maxIndex ? "#94a3b8" : "#22b4ad",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
                  cursor: currentIndex >= maxIndex ? "default" : "pointer",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "all 0.3s ease"
                }}
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="9,18 15,12 9,6" />
                </svg>
              </button>
            </>
          )}

          {/* Cards Track */}
          <div style={{ overflow: "hidden" }}>
            <div
              style={{
                display: "flex",
                transition: "transform 0.5s ease-in-out",
                transform: `translateX(-${currentIndex * (100 / itemsPerView)}%)`
              }}
            >
              {testimonios.map((testimonio, index) => {
                const isCenter = index === currentIndex + Math.floor(itemsPerView / 2);
                return (
                  <div
                    key={index}
                    style={{
                      flex: `0 0 ${100 / itemsPerView}%`,
                      boxSizing: "border-box",
                      transition: "all 0.5s ease-out",
                      opacity: visible ? 1 : 0,
                      transform: visible ? "translateY(0)" : "translateY(30px)"
                    }}
                  >
                    <div
                      style={{
                        borderRadius: "16px",
                        border: isCenter ? "1.5px solid #22b4ad" : "0.5px solid #e5e7eb",
                        padding: "1.5rem",
                        margin: "0 8px",
                        backgroundColor: "#ffffff",
                        height: "100%"
                      }}
                    >
                    {/* Stars and Badge Row */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: "16px"
                      }}
                    >
                      {/* Stars */}
                      <div style={{ display: "flex", gap: "2px" }}>
                        {[...Array(5)].map((_, i) => (
                          <StarIcon key={i} />
                        ))}
                      </div>

                      {/* Badge */}
                      <span
                        style={{
                          backgroundColor: "#e6faf9",
                          color: "#0e8a85",
                          padding: "4px 12px",
                          borderRadius: "20px",
                          fontSize: "11px",
                          fontWeight: 500
                        }}
                      >
                        {testimonio.badge}
                      </span>
                    </div>

                    {/* Testimonial Text */}
                    <p
                      style={{
                        fontSize: "13px",
                        color: "#4a4a5a",
                        lineHeight: 1.65,
                        fontStyle: "italic",
                        marginBottom: "16px"
                      }}
                    >
                      "{testimonio.text}"
                    </p>

                    {/* Separator */}
                    <div
                      style={{
                        height: "0.5px",
                        backgroundColor: "#e5e7eb",
                        marginBottom: "16px"
                      }}
                    />

                    {/* Author */}
                    <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
                      {/* Avatar */}
                      <div
                        style={{
                          width: "36px",
                          height: "36px",
                          borderRadius: "50%",
                          backgroundColor: "#22b4ad",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          color: "#ffffff",
                          fontSize: "13px",
                          fontWeight: 600
                        }}
                      >
                        {testimonio.initials}
                      </div>

                      {/* Name and Location */}
                      <div>
                        <p
                          style={{
                            fontSize: "13px",
                            fontWeight: 600,
                            color: "#1a1a2e",
                            margin: 0
                          }}
                        >
                          {testimonio.name}
                        </p>
                        <p
                          style={{
                            fontSize: "11px",
                            color: "#64748b",
                            margin: 0
                          }}
                        >
                          {testimonio.location}
                        </p>
                      </div>
                    </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Dots */}
          <div style={{ display: "flex", justifyContent: "center", gap: "8px", marginTop: "24px" }}>
            {Array.from({ length: maxIndex + 1 }).map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                aria-label={`Ir a testimonio ${index + 1}`}
                style={{
                  width: currentIndex === index ? "24px" : "8px",
                  height: "8px",
                  borderRadius: "4px",
                  border: "none",
                  backgroundColor: currentIndex === index ? "#22b4ad" : "#cbd5e1",
                  cursor: "pointer",
                  transition: "all 0.3s ease"
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonios;
