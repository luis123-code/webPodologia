import { usePlantilla, formatPhoneForDisplay, formatPhoneForWhatsApp } from "@/contexts/PlantillaContext";

const Footer = () => {
  const { telefono } = usePlantilla();
  const displayPhone = telefono ? formatPhoneForDisplay(telefono) : "981 736 880";
  const whatsappNumber = telefono ? formatPhoneForWhatsApp(telefono) : "51981736880";
  const servicios = [
    "Quiropodología",
    "Uñas encarnadas",
    "Hongos en uñas",
    "Callosidades",
    "Pie diabético",
    "Hallux valgus",
    "Verrugas plantares"
  ];

  const zonas = [
    "Miraflores",
    "San Isidro",
    "Surco",
    "San Miguel",
    "Pueblo Libre",
    "Lince",
    "Los Olivos",
    "Jesús María"
  ];

  const navegacion = [
    "Inicio",
    "Quiénes somos",
    "Servicios",
    "Primera visita",
    "Resultados",
    "Testimonios",
    "Contacto"
  ];

  return (
    <footer style={{ backgroundColor: "#1a2332", padding: "60px 0 0 0" }}>
      <style>{`
        .footer-grid {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1fr;
          gap: 2.5rem;
          padding-bottom: 40px;
          border-bottom: 0.5px solid rgba(255,255,255,0.1);
        }
        @media (max-width: 1024px) {
          .footer-grid {
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
          }
        }
        @media (max-width: 640px) {
          .footer-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
          .footer-bottom {
            flex-direction: column !important;
            text-align: center;
          }
        }
      `}</style>
      <div style={{ maxWidth: "1200px", margin: "0 auto", padding: "0 24px" }}>
        {/* Main Grid - 4 Columns */}
        <div className="footer-grid">
          {/* Column 1 - Brand */}
          <div style={{ gridColumn: "span 1" }}>
            {/* Name */}
            <h3
              style={{
                fontSize: "20px",
                fontWeight: 500,
                color: "#22b4ad",
                margin: "0 0 4px 0"
              }}
            >
              Zevallos FootCare
            </h3>
            <p
              style={{
                fontSize: "13px",
                color: "rgba(255,255,255,0.5)",
                margin: "0 0 12px 0"
              }}
            >
              Podología a domicilio · Lima
            </p>

            {/* Pill Badge */}
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: "6px",
                backgroundColor: "rgba(34,180,173,0.15)",
                border: "1px solid rgba(34,180,173,0.3)",
                padding: "6px 12px",
                borderRadius: "20px",
                marginBottom: "16px"
              }}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#22b4ad" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <polyline points="20 6 9 17 4 12" />
              </svg>
              <span style={{ fontSize: "12px", color: "#22b4ad" }}>100% atención en tu hogar</span>
            </div>

            {/* Description */}
            <p
              style={{
                fontSize: "13px",
                color: "rgba(255,255,255,0.55)",
                lineHeight: 1.7,
                margin: "0 0 20px 0"
              }}
            >
              Llevamos el cuidado profesional de tus pies directamente a tu domicilio. Sin desplazarte, sin esperas. Equipos esterilizados y podólogos certificados en todos los distritos de Lima.
            </p>

            {/* Contact Info */}
            <div style={{ marginBottom: "20px" }}>
              {/* Phone */}
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22b4ad" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
                </svg>
                <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.65)" }}>{displayPhone}</span>
              </div>

              {/* Hours */}
              <div style={{ display: "flex", alignItems: "center", gap: "10px", marginBottom: "10px" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22b4ad" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.65)" }}>Lun – Sáb: 9:00 am – 8:00 pm</span>
              </div>

              {/* Coverage */}
              <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#22b4ad" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
                  <circle cx="12" cy="10" r="3" />
                </svg>
                <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.65)" }}>Atendemos en toda Lima</span>
              </div>
            </div>

            {/* Social Buttons */}
            <div style={{ display: "flex", gap: "10px" }}>
              <a
                href={`https://wa.me/${whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "8px",
                  backgroundColor: "rgba(255,255,255,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "background-color 0.3s"
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#22b4ad")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.08)")}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
                </svg>
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "8px",
                  backgroundColor: "rgba(255,255,255,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "background-color 0.3s"
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#22b4ad")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.08)")}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#ffffff">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  width: "34px",
                  height: "34px",
                  borderRadius: "8px",
                  backgroundColor: "rgba(255,255,255,0.08)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "background-color 0.3s"
                }}
                onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#22b4ad")}
                onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.08)")}
              >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
            </div>
          </div>

          {/* Column 2 - Servicios */}
          <div>
            <h4
              style={{
                fontSize: "12px",
                fontWeight: 600,
                color: "#22b4ad",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                margin: "0 0 16px 0"
              }}
            >
              Servicios
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {servicios.map((item, index) => (
                <li key={index} style={{ marginBottom: "10px" }}>
                  <a
                    href="#servicios"
                    style={{
                      fontSize: "13px",
                      color: "rgba(255,255,255,0.6)",
                      textDecoration: "none",
                      transition: "color 0.3s"
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#22b4ad")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Zonas */}
          <div>
            <h4
              style={{
                fontSize: "12px",
                fontWeight: 600,
                color: "#22b4ad",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                margin: "0 0 16px 0"
              }}
            >
              Zonas de atención
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
              {zonas.map((item, index) => (
                <li key={index} style={{ marginBottom: "10px" }}>
                  <span style={{ fontSize: "13px", color: "rgba(255,255,255,0.6)" }}>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Navegación */}
          <div>
            <h4
              style={{
                fontSize: "12px",
                fontWeight: 600,
                color: "#22b4ad",
                textTransform: "uppercase",
                letterSpacing: "1.5px",
                margin: "0 0 16px 0"
              }}
            >
              Navegación
            </h4>
            <ul style={{ listStyle: "none", padding: 0, margin: "0 0 20px 0" }}>
              {navegacion.map((item, index) => (
                <li key={index} style={{ marginBottom: "10px" }}>
                  <a
                    href={`#${item.toLowerCase().replace(/\s+/g, "-")}`}
                    style={{
                      fontSize: "13px",
                      color: "rgba(255,255,255,0.6)",
                      textDecoration: "none",
                      transition: "color 0.3s"
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "#22b4ad")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.6)")}
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>

            {/* ¿Cómo funciona? */}
            <h5
              style={{
                fontSize: "12px",
                fontWeight: 600,
                color: "#22b4ad",
                textTransform: "uppercase",
                letterSpacing: "1px",
                margin: "0 0 10px 0"
              }}
            >
              ¿Cómo funciona?
            </h5>
            <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.5)", lineHeight: 1.7, margin: 0 }}>
              1. Agendas tu cita<br />
              2. Llegamos a tu casa<br />
              3. Te atendemos en casa<br />
              4. Sin colas ni traslados
            </p>
          </div>
        </div>

        {/* Bottom Bar */}
        <div
          className="footer-bottom"
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
            padding: "20px 0"
          }}
        >
          <p style={{ fontSize: "12px", color: "rgba(255,255,255,0.35)", margin: 0 }}>
            © 2026 Zevallos FootCare. Todos los derechos reservados.
          </p>

          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <div
              style={{
                width: "8px",
                height: "8px",
                borderRadius: "50%",
                backgroundColor: "#22b4ad"
              }}
            />
            <span style={{ fontSize: "12px", color: "rgba(255,255,255,0.4)" }}>
              Podología a domicilio · Lima, Perú
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
