import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useEffect, useState } from "react";
import logoPrincipal from "@/assets/logoPrincipal.png";

const tags = ["A domicilio", "Equipos esterilizados", "Certificados", "Todo Lima"];

const features = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#22b4ad" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
    ),
    title: "Atención personalizada",
    desc: "Nos importa tu bienestar. Nuestros profesionales se toman el tiempo necesario para cuidar cada detalle de tus pies."
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#22b4ad" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <polyline points="12 6 12 12 16 14" />
      </svg>
    ),
    title: "Precios competitivos",
    desc: "Contamos con precios justos y planes anuales o semestrales para economizar en el cuidado de tus pies."
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#22b4ad" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
        <path d="m9 12 2 2 4-4" />
      </svg>
    ),
    title: "Podólogos profesionales",
    desc: "Nuestro equipo certificado resuelve las afecciones más complejas con una exhaustiva selección de personal."
  }
];

const LogoImage = () => (
  <img 
    src={logoPrincipal} 
    alt="Zevallos FootCare Logo" 
    style={{ width: "120px", height: "auto" }}
  />
);

const QuienesSomos = () => {
  const { ref, visible } = useScrollReveal(0.25);
  const [animatedFeatures, setAnimatedFeatures] = useState<boolean[]>([false, false, false]);

  useEffect(() => {
    if (visible) {
      features.forEach((_, index) => {
        setTimeout(() => {
          setAnimatedFeatures(prev => {
            const newState = [...prev];
            newState[index] = true;
            return newState;
          });
        }, index * 150);
      });
    }
  }, [visible]);

  return (
    <section id="quienes-somos" style={{ padding: "80px 0", backgroundColor: "#f8fafc" }} ref={ref}>
      <div style={{ maxWidth: "1100px", margin: "0 auto", padding: "0 24px" }}>
        {/* Part 1 - Two Column Layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "3rem",
            alignItems: "center",
            paddingBottom: "48px",
            borderBottom: "0.5px solid #e5e7eb",
            marginBottom: "48px"
          }}
        >
          {/* Left Column */}
          <div
            style={{
              transition: "all 0.8s ease-out",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(-30px)"
            }}
          >
            {/* Eyebrow */}
            <p
              style={{
                fontSize: "12px",
                fontWeight: 600,
                color: "#22b4ad",
                textTransform: "uppercase",
                letterSpacing: "2px",
                marginBottom: "12px"
              }}
            >
              Bienvenidos a Zevallos FootCare
            </p>

            {/* Title */}
            <h2
              style={{
                fontSize: "clamp(28px, 5vw, 40px)",
                fontWeight: 500,
                color: "#1a1a2e",
                margin: "0 0 20px 0",
                lineHeight: 1.3
              }}
            >
              Quiénes somos
            </h2>

            {/* Paragraphs */}
            <p
              style={{
                fontSize: "15px",
                color: "#4a4a5a",
                lineHeight: 1.7,
                marginBottom: "16px"
              }}
            >
              Somos un centro especializado en podología a domicilio, comprometidos con la salud de tus pies. Contamos con equipos modernos y un equipo de profesionales certificados que brindan atención personalizada en la comodidad de tu hogar.
            </p>
            <p
              style={{
                fontSize: "15px",
                color: "#4a4a5a",
                lineHeight: 1.7,
                marginBottom: "24px"
              }}
            >
              Atendemos en los principales distritos de Lima: Miraflores, San Isidro, Surco, San Borja, La Molina y más. Llevamos el cuidado podológico profesional directamente a tu puerta.
            </p>

            {/* Tags */}
            <div style={{ display: "flex", flexWrap: "wrap", gap: "8px" }}>
              {tags.map((tag, index) => (
                <span
                  key={index}
                  style={{
                    backgroundColor: "#e6faf9",
                    color: "#0e8a85",
                    padding: "6px 14px",
                    borderRadius: "20px",
                    fontSize: "12px",
                    fontWeight: 500,
                    transition: "all 0.4s ease-out",
                    opacity: visible ? 1 : 0,
                    transform: visible ? "scale(1)" : "scale(0.8)",
                    transitionDelay: `${index * 100}ms`
                  }}
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right Column - Card */}
          <div
            style={{
              backgroundColor: "#f8f8f8",
              borderRadius: "16px",
              border: "0.5px solid #e5e7eb",
              padding: "2.5rem",
              textAlign: "center",
              transition: "all 0.8s ease-out 0.2s",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateX(0)" : "translateX(30px)"
            }}
          >
            {/* Logo */}
            <div
              style={{
                width: "180px",
                height: "180px",
                backgroundColor: "#e6faf9",
                borderRadius: "50%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                margin: "0 auto 16px",
                padding: "10px"
              }}
            >
              <LogoImage />
            </div>

            {/* Name */}
            <h3
              style={{
                fontSize: "22px",
                fontWeight: 500,
                color: "#22b4ad",
                margin: "0 0 4px 0"
              }}
            >
              Zevallos FootCare
            </h3>

            {/* Subtitle */}
            <p
              style={{
                fontSize: "11px",
                color: "#64748b",
                textTransform: "uppercase",
                letterSpacing: "1px",
                margin: "0 0 20px 0"
              }}
            >
              Centro Podológico
            </p>

            {/* Badges */}
            <div style={{ display: "flex", justifyContent: "center", gap: "12px" }}>
              <span
                style={{
                  border: "0.5px solid #22b4ad",
                  color: "#22b4ad",
                  padding: "6px 12px",
                  borderRadius: "16px",
                  fontSize: "12px",
                  fontWeight: 500
                }}
              >
                +735 pacientes
              </span>
              <span
                style={{
                  border: "0.5px solid #22b4ad",
                  color: "#22b4ad",
                  padding: "6px 12px",
                  borderRadius: "16px",
                  fontSize: "12px",
                  fontWeight: 500
                }}
              >
                12 años
              </span>
            </div>
          </div>
        </div>

        {/* Part 2 - Why Choose Us */}
        <div style={{ textAlign: "center" }}>
          {/* Eyebrow */}
          <p
            style={{
              fontSize: "12px",
              fontWeight: 600,
              color: "#22b4ad",
              textTransform: "uppercase",
              letterSpacing: "2px",
              marginBottom: "12px",
              transition: "all 0.6s ease",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)"
            }}
          >
            Nuestros clientes nos respaldan
          </p>

          {/* Title */}
          <h2
            style={{
              fontSize: "24px",
              fontWeight: 500,
              color: "#1a1a2e",
              margin: "0 0 32px 0",
              transition: "all 0.6s ease 0.1s",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)"
            }}
          >
            ¿Por qué elegir Zevallos FootCare?
          </h2>

          {/* Features Grid */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
              gap: "20px"
            }}
          >
            {features.map((feature, index) => (
              <div
                key={index}
                style={{
                  borderRadius: "16px",
                  border: "0.5px solid #e5e7eb",
                  padding: "1.75rem",
                  textAlign: "center",
                  backgroundColor: "#ffffff",
                  transition: "all 0.5s ease-out",
                  opacity: animatedFeatures[index] ? 1 : 0,
                  transform: animatedFeatures[index] ? "translateY(0)" : "translateY(30px)"
                }}
              >
                {/* Icon Circle */}
                <div
                  style={{
                    width: "56px",
                    height: "56px",
                    backgroundColor: "#e6faf9",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 16px"
                  }}
                >
                  {feature.icon}
                </div>

                {/* Feature Title */}
                <h4
                  style={{
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "#22b4ad",
                    margin: "0 0 8px 0"
                  }}
                >
                  {feature.title}
                </h4>

                {/* Feature Description */}
                <p
                  style={{
                    fontSize: "13px",
                    color: "#64748b",
                    lineHeight: 1.6,
                    margin: 0
                  }}
                >
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default QuienesSomos;
