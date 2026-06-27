import { useScrollRevealDown } from "@/hooks/useScrollReveal";
import { useEffect, useState } from "react";
import { usePlantilla, formatPhoneForWhatsApp } from "@/contexts/PlantillaContext";

interface SobreNosotrosProps {
  doctorImage?: string;
  doctorName?: string;
  doctorSpecialty?: string;
}

const SobreNosotros = ({
  doctorImage: propDoctorImage,
  doctorName: propDoctorName = "Herlinda Zevallos",
  doctorSpecialty: propDoctorSpecialty = "Podóloga Especialista"
}: SobreNosotrosProps) => {
  const { galeriaProfesional, telefono } = usePlantilla();
  const doctorImage = propDoctorImage || (galeriaProfesional.length > 0 ? galeriaProfesional[0] : "/src/assets/about-doctor.jpg");
  const doctorName = propDoctorName;
  const doctorSpecialty = propDoctorSpecialty;
  const whatsappNumber = telefono ? formatPhoneForWhatsApp(telefono) : "51981736880";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Hola,%20quiero%20agendar%20una%20cita`;
  const { ref, visible } = useScrollRevealDown(0.25);
  const [animatedItems, setAnimatedItems] = useState<boolean[]>([false, false, false, false, false]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (visible && !isMobile) {
      // Animate benefits one by one (only on desktop)
      [0, 1, 2, 3, 4].forEach((index) => {
        setTimeout(() => {
          setAnimatedItems(prev => {
            const newState = [...prev];
            newState[index] = true;
            return newState;
          });
        }, index * 150);
      });
    } else if (isMobile) {
      // Show all items immediately on mobile
      setAnimatedItems([true, true, true, true, true]);
    }
  }, [visible, isMobile]);

  const beneficios = [
    "Profesionales certificados y avalados",
    "Más de 8 años de experiencia",
    "Aparatología moderna para tratamientos efectivos",
    "Atención multidisciplinaria para cada necesidad",
    "Resultados comprobados"
  ];

  return (
    <section id="sobre-nosotros" style={{ padding: "80px 0", backgroundColor: "#f8fafc" }} ref={ref}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        {/* Separator Line */}
        <div className="w-full h-0.5 bg-gradient-to-r from-gray-200 via-[#22b4ad]/30 to-gray-200 mb-8" />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
            gap: "32px",
            alignItems: "center"
          }}
        >
          {/* Left Column - Image */}
          <div 
            style={{ 
              position: "relative",
              transition: isMobile ? "none" : "all 0.8s ease-out",
              opacity: isMobile ? 1 : visible ? 1 : 0,
              transform: isMobile ? "translateX(0)" : visible ? "translateX(0)" : "translateX(-40px)",
              padding: "0 16px"
            }}
          >
            <style>{`
              @media (min-width: 768px) {
                .image-container {
                  padding: 0 !important;
                }
              }
            `}</style>
            <div
              className="image-container"
              style={{
                position: "relative",
                borderRadius: "16px",
                overflow: "hidden",
                boxShadow: "0 20px 40px rgba(0, 0, 0, 0.1)",
                width: "100%"
              }}
            >
              <img
                src={doctorImage}
                alt={doctorName}
                style={{
                  width: "100%",
                  height: "auto",
                  maxHeight: "500px",
                  objectFit: "cover",
                  display: "block",
                  aspectRatio: "4/5"
                }}
              />
              {/* Badge */}
              <div
                style={{
                  position: "absolute",
                  bottom: "16px",
                  left: "16px",
                  right: "16px",
                  backgroundColor: "rgba(0, 0, 0, 0.75)",
                  backdropFilter: "blur(10px)",
                  padding: "12px 16px",
                  borderRadius: "12px",
                  color: "#ffffff"
                }}
              >
                <p
                  style={{
                    margin: 0,
                    fontWeight: 700,
                    fontSize: "clamp(14px, 4vw, 18px)",
                    lineHeight: 1.3
                  }}
                >
                  {doctorName}
                </p>
                <p
                  style={{
                    margin: "4px 0 0 0",
                    fontSize: "clamp(12px, 3vw, 14px)",
                    color: "#22b4ad",
                    fontWeight: 500
                  }}
                >
                  {doctorSpecialty}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column - Content */}
          <div
            style={{
              transition: isMobile ? "none" : "all 0.8s ease-out 0.2s",
              opacity: isMobile ? 1 : visible ? 1 : 0,
              transform: isMobile ? "translateX(0)" : visible ? "translateX(0)" : "translateX(40px)"
            }}
          >
            {/* Eyebrow - Large styled like example */}
            <span
              style={{
                display: "inline-block",
                color: "#22b4ad",
                fontSize: "16px",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "3px",
                marginBottom: "12px",
                fontFamily: "system-ui, -apple-system, sans-serif",
                transition: isMobile ? "none" : "all 0.6s ease-out",
                opacity: isMobile ? 1 : visible ? 1 : 0,
                transform: isMobile ? "translateY(0)" : visible ? "translateY(0)" : "translateY(20px)"
              }}
            >
              EXPERIENCIA Y TECNOLOGÍA A TU SERVICIO
            </span>

            {/* Separator Line */}
            <div
              style={{
                width: "80px",
                height: "4px",
                backgroundColor: "#22b4ad",
                marginBottom: "24px",
                borderRadius: "2px",
                transition: isMobile ? "none" : "all 0.6s ease-out 0.1s",
                opacity: isMobile ? 1 : visible ? 1 : 0,
                transform: isMobile ? "scaleX(1)" : visible ? "scaleX(1)" : "scaleX(0)",
                transformOrigin: "left"
              }}
            />

            {/* Title */}
            <h2
              style={{
                margin: "0 0 20px 0",
                fontSize: "clamp(28px, 4vw, 40px)",
                fontWeight: 700,
                color: "#1a1a2e",
                lineHeight: 1.2,
                transition: isMobile ? "none" : "all 0.6s ease-out 0.2s",
                opacity: isMobile ? 1 : visible ? 1 : 0,
                transform: isMobile ? "translateY(0)" : visible ? "translateY(0)" : "translateY(20px)"
              }}
            >
              Deja la salud de tus pies en manos de profesionales certificados
            </h2>

            {/* Stars */}
            <div style={{ 
              display: "flex", 
              gap: "4px", 
              marginBottom: "24px",
              transition: isMobile ? "none" : "all 0.6s ease-out 0.3s",
              opacity: isMobile ? 1 : visible ? 1 : 0,
              transform: isMobile ? "translateY(0)" : visible ? "translateY(0)" : "translateY(15px)"
            }}>
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="#f5a623"
                  style={{ 
                    flexShrink: 0,
                    transition: isMobile ? "none" : `all 0.4s ease-out ${0.3 + i * 0.1}s`,
                    opacity: isMobile ? 1 : visible ? 1 : 0,
                    transform: isMobile ? "scale(1)" : visible ? "scale(1)" : "scale(0)"
                  }}
                >
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>

            {/* Benefits List */}
            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 32px 0" }}>
              {beneficios.map((beneficio, index) => (
                <li
                  key={index}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "12px",
                    marginBottom: "16px",
                    fontSize: "16px",
                    color: "#4a4a5a",
                    transition: `all 0.5s ease-out ${0.4 + index * 0.1}s`,
                    opacity: animatedItems[index] ? 1 : 0,
                    transform: animatedItems[index] ? "translateX(0)" : "translateX(-20px)"
                  }}
                >
                  {/* Check Icon */}
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#22b4ad"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    style={{ 
                      flexShrink: 0,
                      transition: `all 0.3s ease-out ${0.5 + index * 0.1}s`,
                      opacity: animatedItems[index] ? 1 : 0,
                      transform: animatedItems[index] ? "scale(1)" : "scale(0)"
                    }}
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                  <span>{beneficio}</span>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "12px",
                backgroundColor: "#22b4ad",
                color: "#ffffff",
                padding: "16px 32px",
                borderRadius: "50px",
                textDecoration: "none",
                fontWeight: 600,
                fontSize: "16px",
                transition: isMobile ? "all 0.3s ease" : "all 0.3s ease, opacity 0.6s ease-out 0.9s, transform 0.6s ease-out 0.9s",
                boxShadow: "0 4px 15px rgba(34, 180, 173, 0.3)",
                cursor: "pointer",
                opacity: isMobile ? 1 : visible ? 1 : 0,
                transform: isMobile ? "translateY(0)" : visible ? "translateY(0)" : "translateY(20px)"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 8px 25px rgba(34, 180, 173, 0.4)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 4px 15px rgba(34, 180, 173, 0.3)";
              }}
            >
              {/* WhatsApp Icon */}
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
              </svg>
              Agendar una cita
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SobreNosotros;
