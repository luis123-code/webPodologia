import { Check, Star } from "lucide-react";
import aboutImg from "@/assets/about-doctor.jpg";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const highlights = [
  "Profesionales certificados y avalados",
  "Más de 8 años de experiencia",
  "Aparatología moderna para tratamientos efectivos",
  "Atención multidisciplinaria para cada necesidad",
  "Resultados comprobados",
];

const AboutSection = () => {
  const { ref, visible } = useScrollReveal();

  return (
    <section id="nosotros" className="section-padding bg-background">
      <div className="container-max" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className={`relative overflow-hidden rounded-xl ${visible ? "animate-fade-in-left" : "opacity-0"}`}>
            <img
              src={aboutImg}
              alt="Profesional de podología"
              className="shadow-lg w-full object-cover max-h-[500px] hover:scale-105 transition-transform duration-700"
              loading="lazy"
              width={800}
              height={1000}
            />
          </div>
          <div className={visible ? "animate-fade-in-right" : "opacity-0"}>
            <p className="text-primary font-semibold mb-2 font-heading tracking-widest uppercase text-sm">Experiencia y tecnología</p>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-foreground mb-4">
              Deja la salud de tus pies en manos de profesionales
            </h2>
            <div className="flex gap-1 mb-6">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
              ))}
            </div>
            <ul className="space-y-3 mb-8">
              {highlights.map((item, i) => (
                <li
                  key={item}
                  className={`flex items-start gap-3 ${visible ? "animate-fade-in-up" : "opacity-0"}`}
                  style={{ animationDelay: `${0.3 + i * 0.1}s` }}
                >
                  <Check className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
            <a
              href="https://wa.me/51981736880?text=Hola,%20quiero%20agendar%20una%20cita"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-primary hover:brightness-110 text-white px-8 py-3 rounded-lg font-heading font-semibold transition-all shadow-lg hover:shadow-xl"
            >
              Agendar una cita
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
