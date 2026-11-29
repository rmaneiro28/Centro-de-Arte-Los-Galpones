import {
  BookOpen,
  Camera,
  Clock,
  ExternalLink,
  Heart,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
} from "lucide-react";
import { centerInfo } from "../data/galponesData";
import ScrollReveal from "./ScrollReveal";
import Logo from "../assets/OndaSolutions.jpeg"

export default function PracticalInfo() {
  const whatsappDirectUrl = `https://wa.me/${centerInfo.contact.whatsappNumber}?text=${encodeURIComponent(
    "Hola, quisiera información sobre la programación de esta semana en Los Galpones."
  )}`;

  return (
    <footer
      id="como-llegar"
      className="border-t border-[#1C3A2B]/12 bg-[#F6F4EF] px-4 pt-16 pb-28 sm:px-6 sm:pt-24 sm:pb-16"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Bloque de Horarios */}
          <ScrollReveal variant="fade-right" duration={800} className="lg:col-span-5">
            <div
              id="horarios"
              className="rounded-3xl border border-[#1C3A2B]/15 bg-[#E3E8E1]/50 p-6 sm:p-8 h-full"
            >
              <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#B85D3B] uppercase">
                <Clock className="h-4 w-4" />
                <span>Horarios de Visita</span>
              </div>
              <h2 className="font-editorial mt-3 text-3xl font-medium text-[#161817]">
                Planea tu recorrido
              </h2>
              <dl className="mt-6 space-y-4 text-sm">
                {[
                  { dt: "Centro Cultural y Jardines", dd: centerInfo.hours.general },
                  { dt: "Galerías y Salas Expositivas", dd: centerInfo.hours.galleries },
                  { dt: "Programación Nocturna", dd: centerInfo.hours.nocturnal },
                  { dt: "Lunes", dd: centerInfo.hours.closedDay, warning: true },
                ].map(({ dt, dd, warning }, i) => (
                  <ScrollReveal key={dt} variant="fade-up" delay={i * 80} duration={600}>
                    <div className={`border-b border-[#1C3A2B]/10 pb-3 last:border-0`}>
                      <dt className={`font-semibold ${warning ? "text-[#B85D3B]" : "text-[#1C3A2B]"}`}>
                        {dt}
                      </dt>
                      <dd className="mt-1 text-[#161817]/80">{dd}</dd>
                    </div>
                  </ScrollReveal>
                ))}
              </dl>
            </div>
          </ScrollReveal>

          {/* Bloque de Ubicación */}
          <ScrollReveal variant="fade-left" delay={120} duration={800} className="lg:col-span-7">
            <div className="flex flex-col justify-between rounded-3xl border border-[#1C3A2B]/15 bg-[#1C3A2B] p-6 text-[#F6F4EF] sm:p-8 h-full">
              <div>
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.16em] text-[#E3E8E1]/80 uppercase">
                  <MapPin className="h-4 w-4 text-[#B85D3B]" />
                  <span>Los Chorros · Caracas</span>
                </div>
                <h2 className="font-editorial mt-3 text-3xl font-medium sm:text-4xl">
                  {centerInfo.address.short}
                </h2>
                <p className="mt-2 text-sm text-[#E3E8E1]/75">
                  {centerInfo.address.reference}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={centerInfo.address.googleMapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-[#F6F4EF] px-5 py-3 text-xs font-semibold text-[#1C3A2B] transition-all hover:-translate-y-0.5 hover:shadow-lg"
                  >
                    <Navigation className="h-3.5 w-3.5 text-[#B85D3B]" />
                    <span>Abrir en Google Maps</span>
                    <ExternalLink className="h-3 w-3 opacity-60" />
                  </a>
                  <a
                    href={centerInfo.address.wazeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#F6F4EF]/30 bg-white/10 px-5 py-3 text-xs font-semibold text-[#F6F4EF] transition-all hover:bg-white/20 hover:-translate-y-0.5"
                  >
                    <Navigation className="h-3.5 w-3.5" />
                    <span>Ir con Waze</span>
                    <ExternalLink className="h-3 w-3 opacity-60" />
                  </a>
                </div>
              </div>

              <div className="mt-8 border-t border-[#F6F4EF]/15 pt-6">
                <p className="text-xs font-semibold tracking-[0.14em] text-[#E3E8E1]/70 uppercase">
                  Contacto y Comunidad
                </p>
                <div className="mt-3 flex flex-wrap gap-3">
                  <a
                    href={centerInfo.contact.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#F6F4EF]/20 px-4 py-2 text-xs font-medium text-[#F6F4EF] transition-all hover:bg-white/10 hover:scale-[1.02]"
                  >
                    <Camera className="h-3.5 w-3.5 text-[#B85D3B]" />
                    <span>{centerInfo.contact.instagramHandle}</span>
                  </a>
                  <a
                    href={whatsappDirectUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#F6F4EF]/20 px-4 py-2 text-xs font-medium text-[#F6F4EF] transition-all hover:bg-white/10 hover:scale-[1.02]"
                  >
                    <MessageCircle className="h-3.5 w-3.5 text-[#E3E8E1]" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={centerInfo.contact.substack}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-[#F6F4EF]/20 px-4 py-2 text-xs font-medium text-[#F6F4EF] transition-all hover:bg-white/10 hover:scale-[1.02]"
                  >
                    <BookOpen className="h-3.5 w-3.5 text-[#B85D3B]" />
                    <span>Boletín Substack</span>
                  </a>
                  <a
                    href={`mailto:${centerInfo.contact.email}`}
                    className="inline-flex items-center gap-2 rounded-full border border-[#F6F4EF]/20 px-4 py-2 text-xs font-medium text-[#F6F4EF] transition-all hover:bg-white/10 hover:scale-[1.02]"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#E3E8E1]" />
                    <span>{centerInfo.contact.email}</span>
                  </a>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Pie editorial */}
        <ScrollReveal variant="fade" delay={200} duration={800}>
          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#1C3A2B]/12 pt-6 text-xs text-[#161817]/60 sm:flex-row sm:items-center">
            <p>
              © {new Date().getFullYear()} Centro de Arte Los Galpones · 20 Años
              generando comunidad en Caracas.
              <br/>
              <img className="w-20 mr-10 rounded-full p-2" src={Logo} alt="Onda Solutions" /> Hecho por <a href="https://www.ondasolutions.tech/"><span className="font-editorial text-sm italic text-[#1C3A2B]">Onda Solutions</span></a>
            </p>
            
            <p className="font-editorial text-sm italic text-[#1C3A2B]">
              Arte contemporáneo · Jardines · Cine · Ciudad
            </p>
          </div>
        </ScrollReveal>
      </div>
    </footer>
  );
}
