import { useScrollRevealDown } from "@/hooks/useScrollReveal";
import { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { usePlantilla, type Servicio } from "@/contexts/PlantillaContext";
import iconoPng from "@/assets/icono.png";

const defaultServices: Servicio[] = [
  { titulo: "Onicomicosis", descripcion: "Hongos en las uñas. Tratamiento antifúngico profesional para eliminar la infección y restaurar la salud de tus uñas." },
  { titulo: "Onicogrifosis", descripcion: "Uñas engrosadas. Reducción y tratamiento de uñas hipertróficas para mejorar su apariencia y funcionalidad." },
  { titulo: "Hiperqueratosis", descripcion: "Dureza y callos. Eliminación profesional de callosidades y durezas para aliviar el dolor y prevenir complicaciones." },
  { titulo: "Onicocriptosis", descripcion: "Uñas encarnadas. Tratamiento especializado para uñas que crecen hacia la piel, aliviando dolor e infección." },
  { titulo: "Micosis dérmica", descripcion: "Hongos en el pie. Tratamiento integral para pie de atleta y otras infecciones fúngicas en la piel." },
  { titulo: "Paroniquia", descripcion: "Uñeros. Tratamiento de infecciones en los bordes de la uña que causan dolor, hinchazón y supuración." },
  { titulo: "Pie geriátrico", descripcion: "Cuidado especializado para adultos mayores, previniendo complicaciones y mejorando la calidad de vida." },
  { titulo: "Pie diabético", descripcion: "Atención especializada para prevenir úlceras, infecciones y amputaciones en pacientes diabéticos." },
  { titulo: "Pie pediátrico", descripcion: "Evaluación y tratamiento de problemas podológicos en niños para un desarrollo saludable." },
  { titulo: "Ortonixia podal", descripcion: "Tratamiento no invasivo para corregir el crecimiento de las uñas usando técnicas de ortonixia." },
  { titulo: "Ortesis podológica", descripcion: "Fabricación y adaptación de dispositivos ortopédicos para corregir deformidades y aliviar el dolor." },
  { titulo: "Venta de antimicóticos", descripcion: "Productos especializados para el tratamiento y prevención de hongos en pies y uñas." }
];

const ServicesSection = () => {
  const { servicios, telefono, galeria } = usePlantilla();
  const services = servicios.length > 0 ? servicios : defaultServices;
  const galleryImages = galeria.length >= 2 ? galeria : [
    "https://podocor.com/wp-content/uploads/2024/11/aefrv001.jpg",
    "https://podocor.com/wp-content/uploads/2024/11/tdvdg.png"
  ];
  const whatsappUrl = telefono ? `https://wa.me/${telefono.replace(/\D/g, "")}?text=Hola,%20quiero%20agendar%20una%20cita` : "https://wa.me/51981736880?text=Hola,%20quiero%20agendar%20una%20cita";
  const { ref, visible } = useScrollRevealDown(0.25);
  const [animatedItems, setAnimatedItems] = useState<boolean[]>(new Array(services.length).fill(false));
  const [animatedImages, setAnimatedImages] = useState<boolean[]>([false, false]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth <= 768);
    checkMobile();
    window.addEventListener("resize", checkMobile);
    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  useEffect(() => {
    if (visible && !isMobile) {
      // Animate on desktop only
      services.forEach((_, index) => {
        setTimeout(() => {
          setAnimatedItems(prev => {
            const newState = [...prev];
            newState[index] = true;
            return newState;
          });
        }, index * 100);
      });

      [0, 1].forEach((_, index) => {
        setTimeout(() => {
          setAnimatedImages(prev => {
            const newState = [...prev];
            newState[index] = true;
            return newState;
          });
        }, 300 + index * 200);
      });
    } else if (isMobile) {
      // Show all immediately on mobile
      setAnimatedItems(new Array(services.length).fill(true));
      setAnimatedImages([true, true]);
    }
  }, [visible, isMobile]);


  return (
    <section id="servicios" style={{ padding: "80px 0", backgroundColor: "#ffffff" }} ref={ref}>
      <style>{`
        @media (max-width: 1025px) {
          .service-img {

          }
          .service-img-container {
    margin-left: 15px;
    display: flex;
    width: 92%;

          }
        }
      `}</style>
      <div className="container-max">
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <h2 style={{
            fontSize: "clamp(28px, 5vw, 40px)",
            fontWeight: 500,
            color: "#1a1a2e",
            margin: "0 0 16px 0",
            transition: isMobile ? "none" : "all 0.6s ease",
            opacity: isMobile ? 1 : visible ? 1 : 0,
            transform: isMobile ? "translateY(0)" : visible ? "translateY(0)" : "translateY(20px)"
          }}>
            Servicios Especializados
          </h2>
          <p 
            className="text-muted-foreground text-lg max-w-2xl mx-auto"
            style={{
              transition: isMobile ? "none" : "all 0.7s ease 0.2s",
              opacity: isMobile ? 1 : visible ? 1 : 0,
              transform: isMobile ? "translateY(0)" : visible ? "translateY(0)" : "translateY(24px)"
            }}
          >
            Conoce nuestros tratamientos especializados en podología clínica con atención personalizada
          </p>
        </div>

        {/* Services Grid - 2 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {/* Left Column - Services List */}
          <div className="lg:col-span-2">
            <div className="space-y-4">
              {services.map((service, index) => (
                <div
                  key={service.titulo}
                  className={`flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm transition-all duration-500 border border-border/50 ${animatedItems[index] ? "opacity-100 translate-x-0" : "opacity-0 -translate-x-8"}`}
                  style={{ transitionDelay: `${index * 80}ms` }}
                >
                  <div className={`w-14 h-14 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0 transition-transform duration-500 ${animatedItems[index] ? "scale-100" : "scale-75"}`}>
                    <img src={iconoPng} alt="icono" className="w-10 h-10 object-contain" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-heading font-bold text-base md:text-lg text-foreground">{service.titulo}</h3>
                    <p className="text-muted-foreground text-sm">{service.descripcion}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Images & CTA */}
          <div className="flex flex-col h-full gap-6">
            {/* WhatsApp Button */}
            <div style={{
              transition: isMobile ? "none" : "all 0.7s ease",
              opacity: isMobile ? 1 : visible ? 1 : 0,
              transform: isMobile ? "translateY(0)" : visible ? "translateY(0)" : "translateY(24px)"
            }}>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-full shadow-lg active:scale-95 transition-all duration-300 font-heading font-semibold"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Agendar una cita</span>
              </a>
            </div>

            {/* Images Grid */}
            <div className="service-img-container flex-1 grid grid-cols-1 gap-4">
              {/* Doctor Image 1 */}
              <div
                className={`service-img-container rounded-2xl overflow-hidden shadow-xl transition-all duration-700 ${animatedImages[0] ? "opacity-100 translate-x-0 scale-100" : "opacity-0 translate-x-12 scale-95"}`}
                style={{ height: "280px" }}
              >
                <img
                  src={galleryImages[0]}
                  alt="Podólogo profesional"
                  className="service-img w-full h-full object-cover transition-transform duration-700"
                />
              </div>

              {/* Doctor Image 2 */}
              <div
                className={`service-img-container rounded-2xl overflow-hidden shadow-xl transition-all duration-700 delay-200 ${animatedImages[1] ? "opacity-100 translate-x-0 scale-100" : "opacity-0 translate-x-12 scale-95"}`}
                style={{ height: "280px" }}
              >
                <img
                  src={galleryImages[1]}
                  alt="Tratamiento podológico"
                  className="service-img w-full h-full object-cover transition-transform duration-700"
                />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default ServicesSection;
