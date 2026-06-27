import { MapPin, Phone, Clock, MessageCircle } from "lucide-react";
import { useState } from "react";

const ContactSection = () => {
  const [form, setForm] = useState({ nombre: "", telefono: "", mensaje: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hola, soy ${form.nombre}. ${form.mensaje}. Mi teléfono: ${form.telefono}`;
    window.open(`https://wa.me/51981736880?text=${encodeURIComponent(text)}`, "_blank");
  };

  return (
    <section id="contacto" className="section-padding bg-background">
      <div className="container-max">
        {/* Separator Line */}
        <div className="w-full h-0.5 bg-gradient-to-r from-gray-200 via-[#22b4ad]/30 to-gray-200 mb-8" />

        <p className="text-primary font-semibold text-center mb-2 font-heading">¡Estamos listos para ayudarte!</p>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-center text-foreground mb-12">
          Información de contacto
        </h2>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="space-y-6 mb-8">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <span className="text-muted-foreground">C. Mártir José Olaya 129, Miraflores 15074</span>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <span className="text-muted-foreground">981 736 880</span>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="w-5 h-5 text-primary mt-1 flex-shrink-0" />
                <span className="text-muted-foreground">9:00 am a 8:00 pm</span>
              </div>
            </div>
            <div className="flex gap-4">
              <a
                href="https://wa.me/51981736880"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-6 py-3 rounded-lg font-heading font-semibold hover:brightness-110 transition-all"
              >
                <MessageCircle className="w-5 h-5" />
                WhatsApp
              </a>
              <a
                href="tel:+51981736880"
                className="inline-flex items-center gap-2 border-2 border-primary text-primary px-6 py-3 rounded-lg font-heading font-semibold hover:bg-primary hover:text-primary-foreground transition-all"
              >
                <Phone className="w-5 h-5" />
                Llamar
              </a>
            </div>
          </div>
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Tu nombre"
              required
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <input
              type="tel"
              placeholder="Tu teléfono"
              required
              value={form.telefono}
              onChange={(e) => setForm({ ...form, telefono: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <textarea
              placeholder="Tu mensaje"
              rows={4}
              required
              value={form.mensaje}
              onChange={(e) => setForm({ ...form, mensaje: e.target.value })}
              className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
            />
            <button
              type="submit"
              className="w-full bg-primary text-primary-foreground py-3 rounded-lg font-heading font-semibold hover:brightness-110 transition-all"
            >
              Enviar por WhatsApp
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
