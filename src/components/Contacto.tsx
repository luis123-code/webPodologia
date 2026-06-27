import { useState, useEffect } from "react";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { usePlantilla, formatPhoneForDisplay, formatPhoneForWhatsApp } from "@/contexts/PlantillaContext";

const Contacto = () => {
  const { ref, visible } = useScrollReveal(0.25);
  const { telefono } = usePlantilla();
  const displayPhone = telefono ? formatPhoneForDisplay(telefono) : "981 736 880";
  const whatsappNumber = telefono ? formatPhoneForWhatsApp(telefono) : "51981736880";
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);
  const [form, setForm] = useState({
    nombre: "",
    telefono: "",
    distrito: "",
    mensaje: ""
  });
  const [modalState, setModalState] = useState<"idle" | "loading" | "success">("idle");
  const [showModal, setShowModal] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Show modal with loading state
    setShowModal(true);
    setModalState("loading");
    
    // Simulate loading for 1.5 seconds then show success
    setTimeout(() => {
      setModalState("success");
      
      // Open WhatsApp after showing success
      setTimeout(() => {
        const text = `Hola, soy ${form.nombre}. Mi teléfono es ${form.telefono}, vivo en ${form.distrito}. ${form.mensaje}`;
        window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`, "_blank");
      }, 1000);
      
      // Close modal after 3 seconds
      setTimeout(() => {
        setShowModal(false);
        setModalState("idle");
        // Reset form
        setForm({ nombre: "", telefono: "", distrito: "", mensaje: "" });
      }, 3000);
    }, 1500);
  };

  const closeModal = () => {
    setShowModal(false);
    setModalState("idle");
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <section id="contacto" style={{ padding: "80px 0", backgroundColor: "#ffffff" }} ref={ref}>
      <div style={{ maxWidth: "1000px", margin: "0 auto", padding: "0 24px" }}>
        {/* Separator Line */}
        <div className="w-full h-0.5 bg-gradient-to-r from-gray-200 via-[#22b4ad]/30 to-gray-200 mb-8" />

        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "40px" }}>
          {/* Eyebrow */}
          <p
            style={{
              fontSize: "13px",
              fontWeight: 500,
              color: "#22b4ad",
              marginBottom: "8px",
              transition: isMobile ? "none" : "all 0.6s ease",
              opacity: isMobile ? 1 : visible ? 1 : 0,
              transform: isMobile ? "translateY(0)" : visible ? "translateY(0)" : "translateY(20px)"
            }}
          >
            ¡Estamos listos para ayudarte!
          </p>

          {/* Title */}
          <h2
            style={{
              fontSize: "clamp(28px, 5vw, 40px)",
              fontWeight: 500,
              color: "#1a1a2e",
              margin: 0,
              transition: isMobile ? "none" : "all 0.6s ease 0.1s",
              opacity: isMobile ? 1 : visible ? 1 : 0,
              transform: isMobile ? "translateY(0)" : visible ? "translateY(0)" : "translateY(20px)"
            }}
          >
            Información de contacto
          </h2>
        </div>

        {/* Two Column Layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))",
            gap: "2rem",
            alignItems: "start"
          }}
        >
          {/* Left Column */}
          <div
            style={{
              transition: isMobile ? "none" : "all 0.8s ease-out",
              opacity: isMobile ? 1 : visible ? 1 : 0,
              transform: isMobile ? "translateX(0)" : visible ? "translateX(0)" : "translateX(-30px)"
            }}
          >
            {/* Info Card */}
            <div
              style={{
                borderRadius: "14px",
                border: "0.5px solid #e5e7eb",
                padding: "1.25rem 1.5rem",
                marginBottom: "16px",
                backgroundColor: "#ffffff"
              }}
            >
              {/* Address */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 0" }}>
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    backgroundColor: "#e6faf9",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22b4ad" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <p style={{ fontSize: "11px", color: "#64748b", textTransform: "uppercase", margin: "0 0 2px 0" }}>Dirección</p>
                  <p style={{ fontSize: "14px", fontWeight: 600, color: "#1a1a2e", margin: 0 }}>C. Mártir José Olaya 129, Miraflores</p>
                </div>
              </div>

              {/* Divider */}
              <div style={{ height: "0.5px", backgroundColor: "#e5e7eb" }} />

              {/* Phone */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 0" }}>
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    backgroundColor: "#e6faf9",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22b4ad" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                  </svg>
                </div>
                <div>
                  <p style={{ fontSize: "11px", color: "#64748b", textTransform: "uppercase", margin: "0 0 2px 0" }}>Teléfono</p>
                  <p style={{ fontSize: "14px", fontWeight: 600, color: "#1a1a2e", margin: 0 }}>{displayPhone}</p>
                </div>
              </div>

              {/* Divider */}
              <div style={{ height: "0.5px", backgroundColor: "#e5e7eb" }} />

              {/* Hours */}
              <div style={{ display: "flex", alignItems: "center", gap: "12px", padding: "12px 0" }}>
                <div
                  style={{
                    width: "36px",
                    height: "36px",
                    borderRadius: "50%",
                    backgroundColor: "#e6faf9",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    flexShrink: 0
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22b4ad" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div>
                  <p style={{ fontSize: "11px", color: "#64748b", textTransform: "uppercase", margin: "0 0 2px 0" }}>Horario</p>
                  <p style={{ fontSize: "14px", fontWeight: 600, color: "#1a1a2e", margin: 0 }}>9:00 am – 8:00 pm</p>
                </div>
              </div>
            </div>

            {/* Buttons */}
            <div style={{ display: "flex", gap: "12px", marginBottom: "16px" }}>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  backgroundColor: "#22b4ad",
                  color: "#ffffff",
                  padding: "11px 16px",
                  borderRadius: "10px",
                  textDecoration: "none",
                  fontSize: "14px",
                  fontWeight: 500
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
                WhatsApp
              </a>
              <a
                href={`tel:${whatsappNumber}`}
                style={{
                  flex: 1,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "8px",
                  backgroundColor: "#ffffff",
                  color: "#22b4ad",
                  border: "1.5px solid #22b4ad",
                  padding: "11px 16px",
                  borderRadius: "10px",
                  textDecoration: "none",
                  fontSize: "14px",
                  fontWeight: 500
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#22b4ad" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                Llamar
              </a>
            </div>

            {/* Trust Block */}
            <div
              style={{
                backgroundColor: "#e6faf9",
                borderRadius: "12px",
                padding: "1rem 1.25rem"
              }}
            >
              {[
                "Atención en menos de 24 horas",
                "Servicio 100% a domicilio en Lima",
                "Sin costos ocultos"
              ].map((item, index) => (
                <div
                  key={index}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: "10px",
                    marginBottom: index < 2 ? "10px" : 0
                  }}
                >
                  <div
                    style={{
                      width: "20px",
                      height: "20px",
                      borderRadius: "50%",
                      backgroundColor: "#22b4ad",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0
                    }}
                  >
                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="20 6 9 17 4 12" />
                    </svg>
                  </div>
                  <span style={{ fontSize: "13px", color: "#0e8a85" }}>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Form */}
          <div
            style={{
              transition: isMobile ? "none" : "all 0.8s ease-out 0.2s",
              opacity: isMobile ? 1 : visible ? 1 : 0,
              transform: isMobile ? "translateX(0)" : visible ? "translateX(0)" : "translateX(30px)"
            }}
          >
            <div
              style={{
                borderRadius: "16px",
                border: "0.5px solid #e5e7eb",
                padding: "1.75rem",
                backgroundColor: "#ffffff"
              }}
            >
              {/* Form Title */}
              <h3
                style={{
                  fontSize: "15px",
                  fontWeight: 500,
                  color: "#1a1a2e",
                  margin: "0 0 4px 0"
                }}
              >
                Envíanos un mensaje
              </h3>
              <p style={{ fontSize: "13px", color: "#64748b", margin: "0 0 20px 0" }}>
                Te responderemos por WhatsApp a la brevedad
              </p>

              {/* Form */}
              <form onSubmit={handleSubmit}>
                {/* Name */}
                <div style={{ marginBottom: "16px" }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: "12px",
                      fontWeight: 500,
                      color: "#64748b",
                      marginBottom: "6px"
                    }}
                  >
                    Tu nombre
                  </label>
                  <input
                    type="text"
                    name="nombre"
                    value={form.nombre}
                    onChange={handleChange}
                    required
                    style={{
                      width: "100%",
                      padding: "12px 14px",
                      borderRadius: "10px",
                      border: "0.5px solid #e5e7eb",
                      backgroundColor: "#f9f9f9",
                      fontSize: "14px",
                      outline: "none",
                      transition: "border-color 0.3s"
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#22b4ad")}
                    onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                  />
                </div>

                {/* Phone */}
                <div style={{ marginBottom: "16px" }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: "12px",
                      fontWeight: 500,
                      color: "#64748b",
                      marginBottom: "6px"
                    }}
                  >
                    Tu teléfono
                  </label>
                  <input
                    type="tel"
                    name="telefono"
                    value={form.telefono}
                    onChange={handleChange}
                    required
                    style={{
                      width: "100%",
                      padding: "12px 14px",
                      borderRadius: "10px",
                      border: "0.5px solid #e5e7eb",
                      backgroundColor: "#f9f9f9",
                      fontSize: "14px",
                      outline: "none",
                      transition: "border-color 0.3s"
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#22b4ad")}
                    onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                  />
                </div>

                {/* District */}
                <div style={{ marginBottom: "16px" }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: "12px",
                      fontWeight: 500,
                      color: "#64748b",
                      marginBottom: "6px"
                    }}
                  >
                    Distrito
                  </label>
                  <input
                    type="text"
                    name="distrito"
                    value={form.distrito}
                    onChange={handleChange}
                    required
                    style={{
                      width: "100%",
                      padding: "12px 14px",
                      borderRadius: "10px",
                      border: "0.5px solid #e5e7eb",
                      backgroundColor: "#f9f9f9",
                      fontSize: "14px",
                      outline: "none",
                      transition: "border-color 0.3s"
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#22b4ad")}
                    onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                  />
                </div>

                {/* Message */}
                <div style={{ marginBottom: "20px" }}>
                  <label
                    style={{
                      display: "block",
                      fontSize: "12px",
                      fontWeight: 500,
                      color: "#64748b",
                      marginBottom: "6px"
                    }}
                  >
                    ¿Cuál es tu problema?
                  </label>
                  <textarea
                    name="mensaje"
                    value={form.mensaje}
                    onChange={handleChange}
                    required
                    rows={4}
                    style={{
                      width: "100%",
                      minHeight: "100px",
                      padding: "12px 14px",
                      borderRadius: "10px",
                      border: "0.5px solid #e5e7eb",
                      backgroundColor: "#f9f9f9",
                      fontSize: "14px",
                      outline: "none",
                      resize: "vertical",
                      transition: "border-color 0.3s",
                      fontFamily: "inherit"
                    }}
                    onFocus={(e) => (e.target.style.borderColor = "#22b4ad")}
                    onBlur={(e) => (e.target.style.borderColor = "#e5e7eb")}
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  style={{
                    width: "100%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: "8px",
                    backgroundColor: "#22b4ad",
                    color: "#ffffff",
                    padding: "13px",
                    borderRadius: "10px",
                    border: "none",
                    fontSize: "14px",
                    fontWeight: 500,
                    cursor: "pointer",
                    transition: "all 0.3s ease"
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#1a9a94";
                    e.currentTarget.style.transform = "translateY(-1px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#22b4ad";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                  </svg>
                  Enviar por WhatsApp
                </button>

                {/* Privacy Text */}
                <p
                  style={{
                    fontSize: "11px",
                    color: "#94a3b8",
                    textAlign: "center",
                    margin: "12px 0 0 0"
                  }}
                >
                  Tu información es privada y no será compartida con terceros
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>

      {/* Success Modal */}
      {showModal && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            backdropFilter: "blur(4px)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 100,
            padding: "20px"
          }}
          onClick={closeModal}
        >
          <div
            style={{
              backgroundColor: "#ffffff",
              borderRadius: "20px",
              padding: "40px 32px",
              maxWidth: "380px",
              width: "100%",
              textAlign: "center",
              boxShadow: "0 25px 50px rgba(0, 0, 0, 0.25)",
              transform: "scale(1)",
              animation: "modalIn 0.3s ease-out"
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <style>{`
              @keyframes modalIn {
                from {
                  opacity: 0;
                  transform: scale(0.9) translateY(20px);
                }
                to {
                  opacity: 1;
                  transform: scale(1) translateY(0);
                }
              }
              @keyframes spin {
                to {
                  transform: rotate(360deg);
                }
              }
              @keyframes checkmark {
                0% {
                  transform: scale(0);
                }
                50% {
                  transform: scale(1.2);
                }
                100% {
                  transform: scale(1);
                }
              }
              .spinner {
                animation: spin 1s linear infinite;
              }
              .checkmark {
                animation: checkmark 0.5s ease-out;
              }
            `}</style>

            {modalState === "loading" && (
              <>
                {/* Spinner */}
                <div
                  className="spinner"
                  style={{
                    width: "56px",
                    height: "56px",
                    border: "4px solid #e6faf9",
                    borderTopColor: "#22b4ad",
                    borderRadius: "50%",
                    margin: "0 auto 24px"
                  }}
                />
                <h3
                  style={{
                    fontSize: "20px",
                    fontWeight: 600,
                    color: "#1a1a2e",
                    margin: "0 0 12px 0"
                  }}
                >
                  Enviando solicitud...
                </h3>
                <p style={{ fontSize: "14px", color: "#64748b", margin: 0 }}>
                  Estamos procesando tu información
                </p>
              </>
            )}

            {modalState === "success" && (
              <>
                {/* Success Checkmark */}
                <div
                  style={{
                    width: "72px",
                    height: "72px",
                    borderRadius: "50%",
                    backgroundColor: "#22b4ad",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    margin: "0 auto 24px"
                  }}
                >
                  <svg
                    className="checkmark"
                    width="36"
                    height="36"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <polyline points="20 6 9 17 4 12" />
                  </svg>
                </div>
                <h3
                  style={{
                    fontSize: "22px",
                    fontWeight: 600,
                    color: "#1a1a2e",
                    margin: "0 0 12px 0"
                  }}
                >
                  ¡Solicitud enviada!
                </h3>
                <p style={{ fontSize: "15px", color: "#64748b", margin: "0 0 8px 0", lineHeight: 1.5 }}>
                  Gracias por contactarnos. En breve te responderemos con la disponibilidad de nuestros horarios.
                </p>
                <p style={{ fontSize: "13px", color: "#22b4ad", margin: 0, fontWeight: 500 }}>
                  Redirigiendo a WhatsApp...
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default Contacto;
