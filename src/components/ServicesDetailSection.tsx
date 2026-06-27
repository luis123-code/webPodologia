import { useScrollReveal } from "@/hooks/useScrollReveal";
import { MessageCircle } from "lucide-react";
import { usePlantilla, formatPhoneForWhatsApp } from "@/contexts/PlantillaContext";
import iconoPng from "@/assets/icono.png";

const ServicesDetailSection = () => {
  const { ref, visible } = useScrollReveal();
  const { galeria, telefono } = usePlantilla();
  const galleryImages = galeria.length >= 2 ? galeria : [
    "https://podocor.com/wp-content/uploads/2024/11/aefrv001.jpg",
    "https://podocor.com/wp-content/uploads/2024/11/tdvdg.png"
  ];
  const whatsappNumber = telefono ? formatPhoneForWhatsApp(telefono) : "51981736880";
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Hola,%20quiero%20agendar%20una%20cita`;

  return (
    <section id="servicios-detalle" className="section-padding bg-gradient-to-br from-secondary via-white to-secondary/50">
      <div className="container-max" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Services List */}
          <div className="lg:col-span-2">
            {/* Header */}
            <div className="mb-8">
              <p className="text-primary font-semibold font-heading tracking-widest uppercase text-sm animate-fade-in-up">
                Atención profesional
              </p>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mt-2 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                Conoce nuestros servicios especializados en podología clínica
              </h2>
            </div>

            {/* Services List */}
            <div className="space-y-4">
              <div className={`flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 border border-border/50 hover:border-primary/30 hover:-translate-y-0.5 ${visible ? "opacity-100 animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: '0s' }}>
                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
                  <img src={iconoPng} alt="icono" className="w-10 h-10 object-contain" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-bold text-base md:text-lg text-foreground">Eliminación de hongos en uñas y pies</h3>
                  <p className="text-muted-foreground text-sm">(onicomicosis – pie de atleta)</p>
                </div>
              </div>
              <div className={`flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 border border-border/50 hover:border-primary/30 hover:-translate-y-0.5 ${visible ? "opacity-100 animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: '0.1s' }}>
                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
                  <img src={iconoPng} alt="icono" className="w-10 h-10 object-contain" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-bold text-base md:text-lg text-foreground">Extracción de uñas y cirugía para uñas encarnadas</h3>
                  <p className="text-muted-foreground text-sm">(onicocriptosis de todos los grados)</p>
                </div>
              </div>
              <div className={`flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 border border-border/50 hover:border-primary/30 hover:-translate-y-0.5 ${visible ? "opacity-100 animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: '0.2s' }}>
                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
                  <img src={iconoPng} alt="icono" className="w-10 h-10 object-contain" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-bold text-base md:text-lg text-foreground">Cuidado avanzado del pie diabético y recuperación en estado crítico</h3>
                  <p className="text-muted-foreground text-sm">(evitamos amputaciones)</p>
                </div>
              </div>
              <div className={`flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 border border-border/50 hover:border-primary/30 hover:-translate-y-0.5 ${visible ? "opacity-100 animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: '0.3s' }}>
                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
                  <img src={iconoPng} alt="icono" className="w-10 h-10 object-contain" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-bold text-base md:text-lg text-foreground">Eliminación de callosidades, verrugas plantares y deformidades estructurales</h3>
                </div>
              </div>
              <div className={`flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 border border-border/50 hover:border-primary/30 hover:-translate-y-0.5 ${visible ? "opacity-100 animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: '0.4s' }}>
                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
                  <img src={iconoPng} alt="icono" className="w-10 h-10 object-contain" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-bold text-base md:text-lg text-foreground">Corrección permanente de juanete – hallux valgus</h3>
                  <p className="text-muted-foreground text-sm">(ortésicos, plantillas, cirugía)</p>
                </div>
              </div>
              <div className={`flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 border border-border/50 hover:border-primary/30 hover:-translate-y-0.5 ${visible ? "opacity-100 animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: '0.5s' }}>
                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
                  <img src={iconoPng} alt="icono" className="w-10 h-10 object-contain" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-bold text-base md:text-lg text-foreground">Tratamiento de lesiones superficiales</h3>
                  <p className="text-muted-foreground text-sm">(heridas menores, infecciones, cortes, quemaduras)</p>
                </div>
              </div>
              <div className={`flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 border border-border/50 hover:border-primary/30 hover:-translate-y-0.5 ${visible ? "opacity-100 animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: '0.6s' }}>
                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
                  <img src={iconoPng} alt="icono" className="w-10 h-10 object-contain" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-bold text-base md:text-lg text-foreground">Urgencias podológicas por traumatismos</h3>
                  <p className="text-muted-foreground text-sm">(levantamiento de uña, incrustaciones)</p>
                </div>
              </div>
              <div className={`flex items-center gap-4 bg-white rounded-xl p-4 shadow-sm hover:shadow-md transition-all duration-300 border border-border/50 hover:border-primary/30 hover:-translate-y-0.5 ${visible ? "opacity-100 animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: '0.7s' }}>
                <div className="w-14 h-14 rounded-lg bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center flex-shrink-0">
                  <img src={iconoPng} alt="icono" className="w-10 h-10 object-contain" />
                </div>
                <div className="flex-1">
                  <h3 className="font-heading font-bold text-base md:text-lg text-foreground">Estudio biomecánico de la marcha y fabricación de plantillas personalizadas</h3>
                  <p className="text-muted-foreground text-sm">(eliminación de dolores en pies – rodillas – cadera – columna y cuello)</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Images & CTA */}
          <div className="space-y-6">
            {/* WhatsApp Button */}
            <div className={`${visible ? "opacity-100 animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: '0.3s' }}>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-full shadow-lg hover:shadow-xl hover:scale-105 transition-all font-heading font-semibold"
              >
                <MessageCircle className="w-5 h-5" />
                <span>Agendar una cita</span>
              </a>
            </div>

            {/* Doctor Image 1 */}
            <div className={`rounded-2xl overflow-hidden shadow-lg ${visible ? "opacity-100 animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: '0.4s' }}>
              <img
                src={galleryImages[0]}
                alt="Podólogo profesional"
                className="w-full h-auto object-cover"
              />
            </div>

            {/* Doctor Image 2 */}
            <div className={`rounded-2xl overflow-hidden shadow-lg ${visible ? "opacity-100 animate-fade-in-up" : "opacity-0"}`} style={{ animationDelay: '0.5s' }}>
              <img
                src={galleryImages[1]}
                alt="Tratamiento podológico"
                className="w-full h-auto object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesDetailSection;
