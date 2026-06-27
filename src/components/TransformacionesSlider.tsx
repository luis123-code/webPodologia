import { useState, useRef, useCallback, useEffect, useMemo } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { usePlantilla, type Caso } from "@/contexts/PlantillaContext";

interface Case {
  beforeImg: string;
  afterImg: string;
  caption: string;
}

interface TransformacionesSliderProps {
  cases?: Case[];
}

const defaultCases: Case[] = [
  {
    beforeImg: "/src/assets/gallery-1.jpg",
    afterImg: "/src/assets/gallery-2.jpg",
    caption: "Tratamiento de onicomicosis"
  },
  {
    beforeImg: "/src/assets/gallery-3.jpg",
    afterImg: "/src/assets/gallery-4.jpg",
    caption: "Corrección de uñas encarnadas"
  },
  {
    beforeImg: "/src/assets/hero-2.jpg",
    afterImg: "/src/assets/hero-3.jpg",
    caption: "Tratamiento completo de pies"
  }
];

const casoToCase = (caso: Caso): Case => ({
  beforeImg: caso.antes,
  afterImg: caso.despues,
  caption: caso.label,
});

interface CaseSliderProps {
  caseData: Case;
  index: number;
}

const CaseSlider = ({ caseData, index }: CaseSliderProps) => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth <= 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const updateSliderPosition = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
    updateSliderPosition(e.clientX);
  };

  const handleMouseMove = useCallback((e: React.MouseEvent | MouseEvent) => {
    if (!isDragging) return;
    updateSliderPosition(e.clientX);
  }, [isDragging, updateSliderPosition]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    updateSliderPosition(e.touches[0].clientX);
  };

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (!isDragging) return;
    updateSliderPosition(e.touches[0].clientX);
  }, [isDragging, updateSliderPosition]);

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove);
      window.addEventListener("touchend", handleTouchEnd);
    }
    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove, handleTouchEnd]);

  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
      {/* Case Number */}
      <div
        style={{
          backgroundColor: "#22b4ad",
          color: "#ffffff",
          padding: "8px 16px",
          borderRadius: "20px",
          fontSize: "14px",
          fontWeight: 700,
          marginBottom: "12px"
        }}
      >
        Caso {index + 1}
      </div>

      {/* Comparison Slider */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
        style={{
          position: "relative",
          width: isMobile ? "240px" : "320px",
          maxWidth: "100%",
          height: isMobile ? "280px" : "360px",
          borderRadius: "12px",
          overflow: "hidden",
          cursor: isDragging ? "grabbing" : "grab",
          boxShadow: "0 10px 30px rgba(0, 0, 0, 0.15)",
          userSelect: "none",
          margin: "0 auto"
        }}
      >
        {/* After Image (Background) */}
        <img
          src={caseData.afterImg}
          alt="Después"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover"
          }}
          draggable={false}
        />

        {/* Before Image (Clipped) */}
        <img
          src={caseData.beforeImg}
          alt="Antes"
          style={{
            position: "absolute",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
            clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`
          }}
          draggable={false}
        />

        {/* Divider Line */}
        <div
          style={{
            position: "absolute",
            top: 0,
            bottom: 0,
            left: `${sliderPosition}%`,
            width: "2px",
            backgroundColor: "#ffffff",
            transform: "translateX(-50%)",
            boxShadow: "0 0 8px rgba(0,0,0,0.4)",
            pointerEvents: "none"
          }}
        />

        {/* Handle */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            left: `${sliderPosition}%`,
            width: "36px",
            height: "36px",
            backgroundColor: "#ffffff",
            border: "3px solid #22b4ad",
            borderRadius: "50%",
            transform: "translate(-50%, -50%)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 3px 10px rgba(0,0,0,0.25)",
            pointerEvents: "none"
          }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22b4ad" strokeWidth="2.5">
            <polyline points="15,18 20,12 15,6" />
            <polyline points="9,18 4,12 9,6" />
          </svg>
        </div>

        {/* Badges */}
        <div
          style={{
            position: "absolute",
            bottom: "20px",
            left: "12px",
            backgroundColor: "rgba(0,0,0,0.75)",
            color: "#ffffff",
            padding: "8px 14px",
            borderRadius: "6px",
            fontSize: "12px",
            fontWeight: 600,
            pointerEvents: "none",
            opacity: sliderPosition >= 50 ? 1 : 0.4,
            transform: sliderPosition >= 50 ? "scale(1.05)" : "scale(1)",
            transition: "all 0.2s ease",
            boxShadow: sliderPosition >= 50 ? "0 0 12px rgba(255,255,255,0.4)" : "none"
          }}
        >
          Antes
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "20px",
            right: "12px",
            backgroundColor: "rgba(34, 180, 173, 0.95)",
            color: "#ffffff",
            padding: "8px 14px",
            borderRadius: "6px",
            fontSize: "12px",
            fontWeight: 600,
            pointerEvents: "none",
            opacity: sliderPosition < 50 ? 1 : 0.4,
            transform: sliderPosition < 50 ? "scale(1.05)" : "scale(1)",
            transition: "all 0.2s ease",
            boxShadow: sliderPosition < 50 ? "0 0 12px rgba(34,180,173,0.6)" : "none"
          }}
        >
          Después
        </div>
      </div>

      {/* Hint */}
      <p style={{ margin: "16px 0 0 0", color: "#94a3b8", fontSize: "12px" }}>
        ← arrastra para comparar →
      </p>

      {/* Caption */}
      <p
        style={{
          textAlign: "center",
          margin: "8px 0 0 0",
          color: "#4a4a5a",
          fontSize: "15px",
          fontWeight: 500,
          maxWidth: "100%",
          padding: "0 16px"
        }}
      >
        {caseData.caption}
      </p>
    </div>
  );
};

const TransformacionesSlider = ({ cases: propCases }: TransformacionesSliderProps) => {
  const { casos } = usePlantilla();
  const cases = useMemo(() => {
    if (propCases && propCases.length > 0) return propCases;
    if (casos.length > 0) return casos.map(casoToCase);
    return defaultCases;
  }, [propCases, casos]);
  const { ref, visible } = useScrollReveal(0.25);
  const [animatedFootprints, setAnimatedFootprints] = useState<boolean[]>([false, false, false, false, false, false]);

  useEffect(() => {
    if (visible) {
      // Animate footprints one by one
      [0, 1, 2, 3, 4, 5].forEach((index) => {
        setTimeout(() => {
          setAnimatedFootprints(prev => {
            const newState = [...prev];
            newState[index] = true;
            return newState;
          });
        }, index * 400);
      });
    }
  }, [visible]);

  return (
    <section id="transformaciones" style={{ padding: "60px 0", backgroundColor: "#f8fafc" }} ref={ref}>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "32px" }}>
          <span
            style={{
              display: "inline-block",
              color: "#22b4ad",
              fontSize: "14px",
              fontWeight: 700,
              textTransform: "uppercase",
              letterSpacing: "3px",
              marginBottom: "12px",
              transition: "all 0.7s ease",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)"
            }}
          >
            TRANSFORMACIONES
          </span>
          <h2
            style={{
              fontSize: "clamp(28px, 5vw, 40px)",
              fontWeight: 500,
              color: "#1a1a2e",
              margin: "0 0 16px 0",
              transition: "all 0.6s ease",
              opacity: visible ? 1 : 0,
              transform: visible ? "translateY(0)" : "translateY(20px)"
            }}
          >
            Resultados que hablan por sí solos
          </h2>
          <p style={{ 
            margin: 0, 
            color: "#64748b", 
            fontSize: "14px",
            transition: "all 0.7s ease 0.2s",
            opacity: visible ? 1 : 0,
            transform: visible ? "translateY(0)" : "translateY(20px)"
          }}>
            Toca y desliza para ver la diferencia
          </p>
        </div>

        {/* Progress Footprints - Appear on scroll */}
        <div style={{ 
          position: "relative", 
          height: "70px", 
          marginBottom: "40px", 
          overflow: "visible",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          maxWidth: "600px",
          margin: "0 auto 40px",
          padding: "0 20px"
        }}>
          {/* Progress line */}
          <div style={{ 
            position: "absolute", 
            bottom: "20px", 
            left: "5%", 
            right: "5%", 
            height: "3px", 
            backgroundColor: "#e2e8f0",
            borderRadius: "2px"
          }}>
            <div style={{
              height: "100%",
              background: "linear-gradient(90deg, #22b4ad, #1a9a94)",
              borderRadius: "2px",
              transition: "width 2s ease-out",
              width: visible ? "100%" : "0%"
            }} />
          </div>
          
          {/* Footprints that appear progressively */}
          {[
            { left: "8%", bottom: "25px" },
            { left: "22%", bottom: "30px" },
            { left: "36%", bottom: "22px" },
            { left: "50%", bottom: "28px" },
            { left: "64%", bottom: "24px" },
            { left: "78%", bottom: "32px" }
          ].map((pos, index) => (
            <svg 
              key={index}
              width="24" 
              height="24" 
              viewBox="0 0 24 24" 
              fill="#22b4ad"
              style={{ 
                position: "absolute",
                left: pos.left,
                bottom: pos.bottom,
                transition: "all 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)",
                opacity: animatedFootprints[index] ? 1 : 0,
                transform: animatedFootprints[index] ? "scale(1) translateY(0)" : "scale(0) translateY(20px)"
              }}
            >
              <path d="M12 2C10 2 8 4 8 6C8 8 10 10 12 10C14 10 16 8 16 6C16 4 14 2 12 2ZM6 10C4 10 2 12 2 14C2 16 4 18 6 18C8 18 10 16 10 14C10 12 8 10 6 10ZM18 10C16 10 14 12 14 14C14 16 16 18 18 18C20 18 22 16 22 14C22 12 20 10 18 10ZM12 14C10 14 8 16 8 18V22H16V18C16 16 14 14 12 14Z" />
            </svg>
          ))}
          
          {/* Start and End markers */}
          <div style={{
            position: "absolute",
            left: "0%",
            bottom: "10px",
            top: "8px",
            fontSize: "12px",
            color: "#64748b",
            fontWeight: 600,
            transition: "all 0.5s ease",
            opacity: visible ? 1 : 0
          }}>Antes</div>
          <div style={{
            position: "absolute",
            right: "0%",
            top: "8px",
            bottom: "10px",
            fontSize: "12px",
            color: "#22b4ad",
            fontWeight: 700,
            transition: "all 0.5s ease 2s",
            opacity: visible ? 1 : 0
          }}>Después</div>
        </div>

        {/* 3 Cases Grid with animation */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: "32px",
            justifyItems: "center"
          }}
        >
          {cases.map((caseData, index) => (
            <div
              key={index}
              style={{
                transition: "all 0.8s cubic-bezier(0.34, 1.56, 0.64, 1)",
                transitionDelay: `${index * 200}ms`,
                opacity: visible ? 1 : 0,
                transform: visible ? "translateY(0) scale(1)" : "translateY(40px) scale(0.95)"
              }}
            >
              <CaseSlider caseData={caseData} index={index} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TransformacionesSlider;
