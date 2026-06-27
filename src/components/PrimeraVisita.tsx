import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useEffect, useState } from "react";

const steps = [
  {
    number: 1,
    title: "Confirmación y preparación",
    description: "Todo listo para tu atención",
    bullets: [
      "Recibirás confirmación por mensaje o llamada",
      "Nuestro especialista llegará puntualmente a tu domicilio",
      "Equipo médico esterilizado y materiales desechables"
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
        <path d="m9 16 2 2 4-4" />
      </svg>
    )
  },
  {
    number: 2,
    title: "Evaluación y anamnesis",
    description: "Conocemos tu historia clínica",
    bullets: [
      "Revisión detallada de antecedentes médicos",
      "Evaluación biomecánica de tu pisada",
      "Exploración física completa de tus pies"
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <line x1="16" y1="13" x2="8" y2="13" />
        <line x1="16" y1="17" x2="8" y2="17" />
        <line x1="10" y1="9" x2="8" y2="9" />
      </svg>
    )
  },
  {
    number: 3,
    title: "Diagnóstico y tratamiento",
    description: "Soluciones efectivas para tus pies",
    bullets: [
      "Quiropodología profesional (corte de uñas, limpieza)",
      "Tratamiento de callosidades y durezas",
      "Manejo de hongos y lesiones podológicas"
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <circle cx="11" cy="11" r="8" />
        <line x1="21" y1="21" x2="16.65" y2="16.65" />
        <path d="M8 11h6" />
        <path d="M11 8v6" />
      </svg>
    )
  },
  {
    number: 4,
    title: "Plan de seguimiento",
    description: "Continuamos tu cuidado",
    bullets: [
      "Recomendaciones personalizadas de calzado",
      "Indicaciones de productos para uso en casa",
      "Programación de tu próxima visita preventiva"
    ],
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-6 h-6">
        <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
        <polyline points="14 2 14 8 20 8" />
        <path d="M8 13h8" />
        <path d="M8 17h8" />
        <path d="M10 9h4" />
      </svg>
    )
  }
];

const PrimeraVisita = () => {
  const { ref, visible } = useScrollReveal(0.3);
  const [animatedSteps, setAnimatedSteps] = useState<boolean[]>([false, false, false, false]);

  useEffect(() => {
    if (visible) {
      steps.forEach((_, index) => {
        setTimeout(() => {
          setAnimatedSteps(prev => {
            const newState = [...prev];
            newState[index] = true;
            return newState;
          });
        }, index * 300);
      });
    }
  }, [visible]);

  return (
    <section id="primera-visita" style={{ padding: "80px 0", backgroundColor: "#f8fafc" }} ref={ref}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          <h2 style={{
            fontSize: "clamp(28px, 5vw, 40px)",
            fontWeight: 500,
            color: "#1a1a2e",
            margin: "0 0 16px 0",
            transition: "all 0.6s ease",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)"
          }}>
            ¿Cómo será tu primera visita?
          </h2>
          <p 
            className={`text-gray-600 text-lg max-w-2xl mx-auto transition-all duration-700 delay-200 transform ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
          >
            Un proceso simple, profesional y cómodo en la tranquilidad de tu hogar
          </p>
        </div>

        {/* Animated Van - Responsive */}
        <div style={{ position: "relative", height: "80px", marginBottom: "32px", overflow: "hidden" }}>
          <style>{`
            @keyframes vanBounce {
              0%, 100% { transform: translateY(0); }
              50% { transform: translateY(-3px); }
            }
            .van-animated {
              animation: vanBounce 0.4s ease-in-out infinite;
            }
            @media (max-width: 640px) {
              .van-container {
                height: 60px !important;
              }
              .van-svg {
                width: 70px !important;
                height: 42px !important;
              }
            }
          `}</style>
          <div 
            className="van-animated"
            style={{
              position: "absolute",
              top: "8px",
              left: visible ? "calc(100% - 110px)" : "-100px",
              transition: "left 3s ease-in-out"
            }}
          >
            {/* Van SVG - Responsive */}
            <svg 
              className="van-svg" 
              width="90" 
              height="54" 
              viewBox="0 0 100 60" 
              fill="none" 
              style={{ filter: "drop-shadow(0 4px 6px rgba(0,0,0,0.2))" }}
            >
              {/* Van body */}
              <rect x="5" y="15" width="85" height="35" rx="5" fill="#22b4ad" />
              {/* Van top */}
              <rect x="15" y="5" width="50" height="15" rx="3" fill="#1a9a94" />
              {/* Windshield */}
              <path d="M65 8 L80 15 L80 25 L65 25 Z" fill="#e0f7fa" />
              {/* Side window */}
              <rect x="20" y="20" width="25" height="15" rx="2" fill="#e0f7fa" />
              {/* Cross/medical symbol */}
              <rect x="50" y="22" width="8" height="12" rx="1" fill="white" />
              <rect x="47" y="25" width="14" height="6" rx="1" fill="white" />
              {/* Wheels */}
              <circle cx="25" cy="50" r="8" fill="#333" />
              <circle cx="25" cy="50" r="4" fill="#666" />
              <circle cx="70" cy="50" r="8" fill="#333" />
              <circle cx="70" cy="50" r="4" fill="#666" />
              {/* Headlight */}
              <circle cx="88" cy="35" r="4" fill="#ffd700" />
              {/* Bumper */}
              <rect x="85" y="42" width="8" height="6" rx="2" fill="#333" />
            </svg>
          </div>
          {/* Road line */}
          <div 
            style={{
              position: "absolute",
              bottom: "16px",
              left: 0,
              width: "100%",
              height: "2px",
              background: "linear-gradient(90deg, #e5e7eb 0%, rgba(34,180,173,0.3) 50%, #e5e7eb 100%)"
            }}
          />
        </div>

        {/* Timeline */}
        <div className="max-w-3xl mx-auto">
          {steps.map((step, index) => (
            <div 
              key={step.number}
              className={`relative flex gap-6 md:gap-8 ${index !== steps.length - 1 ? "pb-12" : ""} transition-all duration-700 ease-out transform ${animatedSteps[index] ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-12"}`}
              style={{ transitionDelay: `${index * 150}ms` }}
            >
              {/* Left side - Number and connector */}
              <div className="flex flex-col items-center">
                {/* Number circle with pulse animation */}
                <div className={`w-12 h-12 md:w-14 md:h-14 rounded-full bg-[#22b4ad] text-white flex items-center justify-center font-heading font-bold text-lg md:text-xl shadow-lg shrink-0 z-10 transition-all duration-500 ${animatedSteps[index] ? "scale-100" : "scale-0"}`} style={{ transitionDelay: `${index * 150 + 100}ms` }}>
                  {step.number}
                </div>
                {/* Connector line with animation */}
                {index !== steps.length - 1 && (
                  <div className={`w-0.5 flex-1 bg-gradient-to-b from-[#22b4ad] to-[#22b4ad]/30 mt-4 transition-all duration-700 origin-top ${animatedSteps[index] ? "scale-y-100" : "scale-y-0"}`} style={{ transitionDelay: `${index * 150 + 200}ms` }} />
                )}
              </div>

              {/* Right side - Content */}
              <div className={`flex-1 bg-gray-50 rounded-xl p-5 md:p-6 transition-all duration-500 border border-gray-100 ${animatedSteps[index] ? "shadow-md" : ""}`}>
                {/* Icon and Title */}
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-[#22b4ad]/10 text-[#22b4ad] flex items-center justify-center shrink-0">
                    {step.icon}
                  </div>
                  <div>
                    <h3 className="font-heading font-bold text-lg md:text-xl text-[#1a1a2e]">
                      {step.title}
                    </h3>
                    <p className="text-gray-500 text-sm">{step.description}</p>
                  </div>
                </div>

                {/* Bullet points */}
                <ul className="space-y-2 mt-4">
                  {step.bullets.map((bullet, bulletIndex) => (
                    <li key={bulletIndex} className="flex items-start gap-2 text-gray-700 text-sm md:text-base">
                      <span className="w-2 h-2 rounded-full bg-[#22b4ad] mt-2 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div 
          className={`text-center mt-16 transition-all duration-700 delay-700 transform ${visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"}`}
        >
          <a
            href="https://wa.me/51981736880?text=Hola,%20quiero%20agendar%20mi%20primera%20visita"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#22b4ad] text-white font-heading font-semibold px-8 py-4 rounded-lg shadow-lg active:scale-95 transition-all duration-300"
            style={{ borderRadius: "8px" }}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
            Agendar mi primera visita
          </a>
        </div>
      </div>
    </section>
  );
};

export default PrimeraVisita;
