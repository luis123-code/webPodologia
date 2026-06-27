import { useState, useEffect } from "react";
import { useScrollRevealDown } from "@/hooks/useScrollReveal";

const stats = [
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="12" cy="7" r="4" />
      </svg>
    ),
    number: "120",
    label: "Pacientes atendidos"
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="8" r="6" />
        <path d="M15.477 12.89L17 22l-5-3-5 3 1.523-9.11" />
      </svg>
    ),
    number: "182",
    label: "Casos complejos resueltos"
  },
  {
    icon: (
      <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
        <line x1="16" y1="2" x2="16" y2="6" />
        <line x1="8" y1="2" x2="8" y2="6" />
        <line x1="3" y1="10" x2="21" y2="10" />
      </svg>
    ),
    number: "12",
    label: "Años de experiencia"
  }
];

interface CounterProps {
  end: number;
  duration?: number;
  isVisible: boolean;
}

const Counter = ({ end, duration = 2000, isVisible }: CounterProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    
    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Ease out cubic
      const easeOut = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(easeOut * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animationFrame);
  }, [end, duration, isVisible]);

  return <span>{count}</span>;
};

const StatsSection = () => {
  const { ref, visible } = useScrollRevealDown(0.3);

  return (
    <section id="estadisticas" style={{ padding: "80px 0", backgroundColor: "#ffffff" }} ref={ref}>
      <div style={{ maxWidth: "900px", margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          {/* Eyebrow with Foot Icon */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px",
              marginBottom: "8px"
            }}
          >
            {/* Foot Icon */}
            <svg width="20" height="20" viewBox="0 0 24 24" fill="#22b4ad">
              <path d="M12 2C10 2 8 4 8 6C8 8 10 10 12 10C14 10 16 8 16 6C16 4 14 2 12 2ZM6 10C4 10 2 12 2 14C2 16 4 18 6 18C8 18 10 16 10 14C10 12 8 10 6 10ZM18 10C16 10 14 12 14 14C14 16 16 18 18 18C20 18 22 16 22 14C22 12 20 10 18 10ZM12 14C10 14 8 16 8 18V22H16V18C16 16 14 14 12 14Z" />
            </svg>
            <p
              style={{
                fontSize: "13px",
                fontWeight: 600,
                color: "#22b4ad",
                textTransform: "uppercase",
                letterSpacing: "2px",
                margin: 0
              }}
            >
              Somos FootCare Zevallos
            </p>
          </div>
          
          {/* Title */}
          <h2
            style={{
              fontSize: "clamp(24px, 4vw, 32px)",
              fontWeight: 600,
              color: "#1a1a2e",
              maxWidth: "600px",
              margin: "0 auto",
              lineHeight: 1.3
            }}
          >
            Nuestros números respaldan nuestra experiencia
          </h2>
        </div>

        {/* Part 1 - Stats Grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "16px",
            marginBottom: "48px"
          }}
        >
          {stats.map((stat, index) => (
            <div
              key={stat.label}
              style={{
                backgroundColor: index === 1 ? "#ffffff" : "#22b4ad",
                border: index === 1 ? "0.5px solid #e5e7eb" : "none",
                borderRadius: "16px",
                padding: "2rem 1.5rem",
                textAlign: "center",
                color: index === 1 ? "#1a1a2e" : "#ffffff"
              }}
            >
              <div
                style={{
                  color: index === 1 ? "#22b4ad" : "#ffffff",
                  display: "flex",
                  justifyContent: "center",
                  marginBottom: "12px"
                }}
              >
                {stat.icon}
              </div>
              <p
                style={{
                  fontSize: "42px",
                  fontWeight: 500,
                  margin: "0 0 8px 0",
                  color: index === 1 ? "#22b4ad" : "#ffffff"
                }}
              >
                <Counter end={parseInt(stat.number)} isVisible={visible} />
              </p>
              <p
                style={{
                  fontSize: "13px",
                  margin: 0,
                  color: index === 1 ? "#64748b" : "rgba(255,255,255,0.9)"
                }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        {/* Part 2 - Central Text Block */}
        <div style={{ textAlign: "center" }}>
          {/* Separator Line */}
          <div
            style={{
              width: "80px",
              height: "2px",
              backgroundColor: "#22b4ad",
              margin: "0 auto 24px",
              borderRadius: "1px"
            }}
          />

          {/* Title */}
          <h3
            style={{
              fontSize: "22px",
              fontWeight: 500,
              color: "#1a1a2e",
              maxWidth: "560px",
              margin: "0 auto 32px",
              lineHeight: 1.4
            }}
          >
            Estamos comprometidos con el cuidado integral y especializado de tus pies
          </h3>

          {/* CTA Button */}
          <a
            href="https://wa.me/51981736880?text=Hola,%20quiero%20agendar%20una%20cita"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "10px",
              backgroundColor: "#22b4ad",
              color: "#ffffff",
              padding: "12px 26px",
              borderRadius: "50px",
              textDecoration: "none",
              fontSize: "14px",
              fontWeight: 600,
              transition: "all 0.3s ease"
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = "0 8px 20px rgba(34, 180, 173, 0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "none";
            }}
          >
            {/* WhatsApp Icon */}
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
            </svg>
            Agendar una cita
          </a>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
