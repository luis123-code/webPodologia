import { Star } from "lucide-react";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const testimonials = [
  {
    name: "María García",
    text: "Excelente atención. Me solucionaron un problema de uñas encarnadas que llevaba meses. Muy profesionales y cuidadosos.",
    rating: 5,
  },
  {
    name: "Carlos Mendoza",
    text: "El mejor servicio de podología que he encontrado. Equipos modernos, ambiente limpio y resultados visibles desde la primera sesión.",
    rating: 5,
  },
  {
    name: "Ana Lucía Torres",
    text: "Tenía hongos en las uñas y después de varias sesiones mi pie se ve completamente sano. ¡Totalmente recomendado!",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="testimonios" className="section-padding bg-secondary">
      <div className="container-max" ref={ref}>
        <p className="text-primary font-semibold text-center mb-2 font-heading tracking-widest uppercase text-sm">Testimonios</p>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
          Lo que dicen nuestros pacientes
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div
              key={t.name}
              className={`bg-card rounded-xl p-8 shadow-sm border border-border hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${
                visible ? "animate-fade-in-up" : "opacity-0"
              }`}
              style={{ animationDelay: `${i * 0.15}s` }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-muted-foreground mb-6 leading-relaxed italic font-body">"{t.text}"</p>
              <p className="font-heading font-semibold text-foreground">{t.name}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
