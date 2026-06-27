import { useState, useEffect } from "react";
import { usePlantilla, formatPhoneForWhatsApp } from "@/contexts/PlantillaContext";
import icono from "@/assets/icono.png";

const WhatsAppChatWidget = ({ isOpen, onToggle }: { isOpen: boolean; onToggle: () => void }) => {
  const { telefono } = usePlantilla();
  const whatsappNumber = telefono ? formatPhoneForWhatsApp(telefono) : "51981736880";
  const [showPreview, setShowPreview] = useState(false);
  const [autoOpen, setAutoOpen] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowPreview(true);
      setAutoOpen(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const shouldShow = isOpen || autoOpen;

  const handleSendMessage = () => {
    if (message.trim()) {
      const encodedMessage = encodeURIComponent(message);
      window.open(`https://wa.me/${whatsappNumber}?text=${encodedMessage}`, "_blank");
      setMessage("");
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleConversationClick = (msg: string) => {
    setMessage(msg);
  };

  const handleClose = () => {
    setAutoOpen(false);
    if (isOpen) {
      onToggle();
    }
  };

  if (!showPreview) return null;

  return (
    <div className="fixed bottom-28 right-6 z-40">
      {shouldShow && (
        <div 
          className="wa-widget"
          style={{
            width: "320px",
            borderRadius: "12px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.15)",
            backgroundColor: "#ffffff",
            overflow: "hidden",
            animation: "fadeInUp 0.5s ease-out"
          }}
        >
          {/* Header */}
          <div className="wa-header" style={{
            backgroundColor: "#25d366",
            padding: "16px",
            display: "flex",
            alignItems: "center",
            gap: "12px"
          }}>
            <div className="wa-header-icon" style={{
              width: "52px",
              height: "52px",
              backgroundColor: "#ffffff",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              overflow: "hidden"
            }}>
              <img src={icono} alt="FOOTCARE" style={{ width: "26px", height: "auto" }} />
            </div>
            <div className="wa-header-info" style={{ flex: 1 }}>
              <p className="wa-header-name" style={{
                color: "#ffffff",
                fontWeight: 600,
                fontSize: "14px",
                margin: 0
              }}>Zevallos FootCare — Podología a Domicilio</p>
            </div>
            <button 
              className="wa-close"
              onClick={handleClose}
              style={{
                backgroundColor: "transparent",
                border: "none",
                cursor: "pointer",
                padding: "4px",
                borderRadius: "4px"
              }}
            >
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                <path d="M1 1l10 10M11 1L1 11" stroke="white" strokeWidth="1.5" strokeLinecap="round"></path>
              </svg>
            </button>
          </div>

          {/* Body */}
          <div className="wa-body" style={{
            padding: "16px"
          }}>
            <div className="wa-intro" style={{
              marginBottom: "16px",
              padding: "12px",
              backgroundColor: "#f0f9f8",
              borderRadius: "8px"
            }}>
              <p className="wa-intro-text" style={{
                color: "#333333",
                fontSize: "13px",
                lineHeight: 1.5,
                margin: 0
              }}>
                👋 ¡Hola! Somos <span className="wa-intro-brand" style={{ fontWeight: 600, color: "#25d366" }}>Zevallos FootCare</span>. Atendemos el cuidado de tus pies <strong>directamente en tu hogar</strong>. ¿En qué podemos ayudarte hoy?
              </p>
            </div>

            <button 
              className="wa-msg"
              onClick={() => handleConversationClick("Hola, quisiera agendar una cita para uñas encarnadas 🦶")}
              style={{ marginBottom: "12px", border: "none", backgroundColor: "#f5f5f5", cursor: "pointer", padding: "12px", width: "100%", borderRadius: "8px", textAlign: "left" }}
            >
              <p style={{
                color: "#555555",
                fontSize: "13px",
                margin: 0,
                lineHeight: 1.4
              }}>Hola, quisiera agendar una cita para uñas encarnadas 🦶</p>
            </button>

            <button 
              className="wa-msg"
              onClick={() => handleConversationClick("¿Tienen disponibilidad para el sábado en Surco?")}
              style={{ marginBottom: "12px", border: "none", backgroundColor: "#f5f5f5", cursor: "pointer", padding: "12px", width: "100%", borderRadius: "8px", textAlign: "left" }}
            >
              <p style={{
                color: "#555555",
                fontSize: "13px",
                margin: 0,
                lineHeight: 1.4
              }}>¿Tienen disponibilidad para el sábado en Surco?</p>
            </button>

            <button 
              className="wa-msg"
              onClick={() => handleConversationClick("¿Cuánto cuesta la consulta a domicilio en Miraflores?")}
              style={{ marginBottom: "12px", border: "none", backgroundColor: "#f5f5f5", cursor: "pointer", padding: "12px", width: "100%", borderRadius: "8px", textAlign: "left" }}
            >
              <p style={{
                color: "#555555",
                fontSize: "13px",
                margin: 0,
                lineHeight: 1.4
              }}>¿Cuánto cuesta la consulta a domicilio en Miraflores?</p>
            </button>
          </div>

          {/* CTA Button */}
          <button 
            className="wa-cta"
            onClick={() => window.open(`https://wa.me/${whatsappNumber}?text=Hola,%20quiero%20agendar%20una%20cita`, "_blank")}
            style={{
              width: "calc(100% - 32px)",
              margin: "0 16px 12px 16px",
              padding: "12px",
              backgroundColor: "#25d366",
              color: "#ffffff",
              border: "none",
              borderRadius: "8px",
              fontWeight: 600,
              fontSize: "14px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              gap: "8px"
            }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="white">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413z"></path>
              <path d="M12 0C5.373 0 0 5.373 0 12c0 2.12.554 4.112 1.523 5.843L.057 23.486a.5.5 0 00.609.61l5.79-1.481A11.94 11.94 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 22c-1.891 0-3.667-.524-5.188-1.435l-.372-.22-3.857.986.998-3.76-.241-.386A9.944 9.944 0 012 12C2 6.477 6.477 2 12 2s10 4.477 10 10-4.477 10-10 10z"></path>
            </svg>
            <span className="wa-cta-text">Iniciar conversación</span>
          </button>

          {/* Footer */}
          <div className="wa-footer" style={{
            padding: "12px 16px 16px 16px",
            display: "flex",
            gap: "8px",
            borderTop: "1px solid #e5e5e5"
          }}>
            <input
              className="wa-input"
              type="text"
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Escribe un mensaje..."
              style={{
                flex: 1,
                padding: "10px 14px",
                border: "1px solid #e5e5e5",
                borderRadius: "8px",
                fontSize: "13px",
                outline: "none"
              }}
            />
            <button
              className="wa-send"
              onClick={handleSendMessage}
              style={{
                width: "40px",
                height: "40px",
                backgroundColor: "#25d366",
                border: "none",
                borderRadius: "8px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                opacity: message.trim() ? 1 : 0.5
              }}
              disabled={!message.trim()}
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="white">
                <path d="M22 2L11 13M22 2L15 22l-4-9-9-4 20-7z" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"></path>
              </svg>
            </button>
          </div>
        </div>
      )}

      <style>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </div>
  );
};

export default WhatsAppChatWidget;
