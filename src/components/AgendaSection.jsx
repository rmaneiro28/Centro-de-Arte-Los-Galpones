import { useMemo, useState } from "react";
import { CalendarPlus, Clock, MapPin, Share2, Ticket } from "lucide-react";
import {
  agendaCategories,
  agendaDays,
  agendaEvents,
  centerInfo,
} from "../data/galponesData";
import { downloadEventIcs, getWhatsAppShareUrl } from "../utils/calendarAndShare";
import ScrollReveal from "./ScrollReveal";

export default function AgendaSection() {
  const [selectedDay, setSelectedDay] = useState("Todos");
  const [selectedCategory, setSelectedCategory] = useState("Todas");

  const filteredEvents = useMemo(() => {
    return agendaEvents.filter((event) => {
      const matchesDay = selectedDay === "Todos" || event.day === selectedDay;
      const matchesCategory =
        selectedCategory === "Todas" || event.category === selectedCategory;
      return matchesDay && matchesCategory;
    });
  }, [selectedDay, selectedCategory]);

  return (
    <section
      id="agenda"
      className="border-t border-[#1C3A2B]/12 bg-[#F6F4EF] px-4 py-16 sm:px-6 sm:py-24"
    >
      <div className="mx-auto max-w-6xl">
        {/* Encabezado editorial */}
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <ScrollReveal variant="fade-right" duration={700}>
            <div>
              <p className="text-xs font-semibold tracking-[0.18em] text-[#B85D3B] uppercase">
                Programación en tiempo real
              </p>
              <h2 className="font-editorial mt-2 text-3xl font-medium text-[#161817] sm:text-5xl">
                Agenda Semanal
              </h2>
            </div>
          </ScrollReveal>
          <ScrollReveal variant="fade-left" delay={120} duration={700}>
            <p className="max-w-md text-sm leading-relaxed text-[#161817]/70">
              {centerInfo.weekLabel}. Filtra por día o disciplina para planificar
              tu visita sin fricción.
            </p>
          </ScrollReveal>
        </div>

        {/* Filtros táctiles */}
        <ScrollReveal variant="fade-up" delay={80} duration={700}>
          <div className="mt-8 space-y-4 rounded-3xl border border-[#1C3A2B]/12 bg-[#E3E8E1]/45 p-4 sm:p-5">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
              <span className="shrink-0 text-[11px] font-semibold tracking-[0.15em] text-[#1C3A2B]/80 uppercase">
                Día
              </span>
              <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0">
                {agendaDays.map((day) => {
                  const active = selectedDay === day;
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => setSelectedDay(day)}
                      className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                        active
                          ? "bg-[#1C3A2B] text-[#F6F4EF] shadow-sm scale-[1.04]"
                          : "border border-[#1C3A2B]/15 bg-[#F6F4EF] text-[#161817]/80 hover:border-[#1C3A2B]/40 hover:scale-[1.02]"
                      }`}
                    >
                      {day}
                    </button>
                  );
                })}
              </div>
            </div>
            <div className="flex flex-col gap-2 border-t border-[#1C3A2B]/10 pt-3 sm:flex-row sm:items-center sm:gap-4">
              <span className="shrink-0 text-[11px] font-semibold tracking-[0.15em] text-[#1C3A2B]/80 uppercase">
                Categoría
              </span>
              <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:pb-0">
                {agendaCategories.map((category) => {
                  const active = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      onClick={() => setSelectedCategory(category)}
                      className={`shrink-0 cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-300 ${
                        active
                          ? "bg-[#B85D3B] text-[#F6F4EF] shadow-sm scale-[1.04]"
                          : "border border-[#1C3A2B]/12 bg-[#F6F4EF]/80 text-[#161817]/75 hover:border-[#B85D3B]/40 hover:scale-[1.02]"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Grid de tarjetas editoriales */}
        {filteredEvents.length === 0 ? (
          <ScrollReveal variant="fade" duration={500}>
            <div className="mt-10 rounded-3xl border border-dashed border-[#1C3A2B]/25 bg-[#E3E8E1]/30 p-10 text-center">
              <p className="font-editorial text-2xl text-[#161817]">
                No hay actividades para esta combinación de filtros.
              </p>
              <button
                type="button"
                onClick={() => { setSelectedDay("Todos"); setSelectedCategory("Todas"); }}
                className="mt-4 cursor-pointer rounded-full bg-[#1C3A2B] px-5 py-2 text-xs font-semibold text-[#F6F4EF] transition-transform hover:scale-105"
              >
                Ver toda la semana
              </button>
            </div>
          </ScrollReveal>
        ) : (
          <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event, i) => {
              const isNocturnal =
                event.category === "Cine a cielo abierto" ||
                event.category === "Música & Noche";

              return (
                <ScrollReveal
                  key={event.id}
                  variant="fade-up"
                  delay={i * 70}
                  duration={600}
                >
                  <article
                    className={`group flex h-full flex-col justify-between rounded-3xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(22,24,23,0.09)] ${
                      event.featured
                        ? "border-[#1C3A2B]/20 bg-white/80"
                        : "border-[#1C3A2B]/12 bg-[#F6F4EF]"
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold tracking-wide text-[#1C3A2B] uppercase">
                          {event.dateLabel}
                        </span>
                        <span
                          className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${
                            isNocturnal
                              ? "bg-[#111613] text-[#F6F4EF]"
                              : "bg-[#E3E8E1] text-[#1C3A2B]"
                          }`}
                        >
                          {event.category}
                        </span>
                      </div>
                      <h3 className="font-editorial mt-3 text-2xl leading-snug font-semibold text-[#161817] transition-colors group-hover:text-[#1C3A2B]">
                        {event.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#161817]/70">
                        {event.description}
                      </p>
                    </div>
                    <div className="mt-6 border-t border-[#1C3A2B]/10 pt-4">
                      <div className="space-y-1.5 text-xs text-[#161817]/80">
                        <div className="flex items-center gap-2">
                          <Clock className="h-3.5 w-3.5 text-[#B85D3B]" />
                          <span className="font-medium">
                            {event.startTime} – {event.endTime}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-3.5 w-3.5 text-[#1C3A2B]" />
                          <span>{event.space}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Ticket className="h-3.5 w-3.5 text-[#B85D3B]" />
                          <span
                            className={`font-semibold ${
                              event.access === "Entrada libre"
                                ? "text-[#1C3A2B]"
                                : "text-[#B85D3B]"
                            }`}
                          >
                            {event.access}
                          </span>
                        </div>
                      </div>
                      <div className="mt-4 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => downloadEventIcs(event)}
                          className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-[#1C3A2B]/20 bg-[#F6F4EF] px-3 py-2 text-xs font-semibold text-[#1C3A2B] transition-all hover:bg-[#1C3A2B] hover:text-[#F6F4EF] hover:scale-[1.02]"
                        >
                          <CalendarPlus className="h-3.5 w-3.5" />
                          <span>Guardar</span>
                        </button>
                        <a
                          href={getWhatsAppShareUrl(event)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-[#1C3A2B]/20 bg-[#E3E8E1]/60 px-3 py-2 text-xs font-semibold text-[#161817] transition-all hover:border-[#1C3A2B]/40 hover:bg-[#E3E8E1] hover:scale-[1.02]"
                        >
                          <Share2 className="h-3.5 w-3.5" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  </article>
                </ScrollReveal>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
