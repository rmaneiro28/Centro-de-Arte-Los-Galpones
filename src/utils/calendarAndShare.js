import { centerInfo } from "../data/galponesData";

/**
 * Calcula si el Centro de Arte Los Galpones está abierto en este momento
 * según la hora local de Caracas (America/Caracas, UTC-4).
 */
export function getLiveStatus(now = new Date()) {
  const caracasParts = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/Caracas",
    weekday: "short",
    hour: "numeric",
    hour12: false,
  }).formatToParts(now);

  const weekdayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
  const weekdayStr = caracasParts.find((p) => p.type === "weekday")?.value;
  const hourStr = caracasParts.find((p) => p.type === "hour")?.value;

  const dayIndex = weekdayMap[weekdayStr] ?? now.getDay();
  const hour = Number.parseInt(hourStr ?? String(now.getHours()), 10) % 24;

  const todaySchedule = centerInfo.hours.scheduleByDay[dayIndex];
  if (!todaySchedule) {
    return {
      isOpen: false,
      label: "Cerrado hoy · Lunes",
      detail: "Abrimos mañana 9:00 AM",
    };
  }

  const isOpen = hour >= todaySchedule.open && hour < todaySchedule.close;
  if (isOpen) {
    return {
      isOpen: true,
      label: `Abierto hoy · ${todaySchedule.label}`,
      detail: "Los Chorros, Caracas",
    };
  }

  if (hour < todaySchedule.open) {
    return {
      isOpen: false,
      label: `Abre hoy · ${todaySchedule.label}`,
      detail: "Jardines y galerías",
    };
  }

  return {
    isOpen: false,
    label: `Cerrado ahora · Hoy ${todaySchedule.label}`,
    detail: "Consulta la agenda semanal",
  };
}

/**
 * Descarga un archivo .ics compatible con Apple Calendar, Google Calendar y Outlook.
 */
export function downloadEventIcs(event) {
  const pad = (n) => String(n).padStart(2, "0");
  const dateCompact = event.isoDate.replace(/-/g, "");
  const startCompact = `${dateCompact}T${pad(event.startHour24)}0000`;
  const endCompact = `${dateCompact}T${pad(event.endHour24)}0000`;

  const icsLines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Centro de Arte Los Galpones//Agenda Semanal//ES",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${event.id}@centrodeartelosgalpones.com`,
    `DTSTART;TZID=America/Caracas:${startCompact}`,
    `DTEND;TZID=America/Caracas:${endCompact}`,
    `SUMMARY:${event.title} — Los Galpones`,
    `DESCRIPTION:${event.description} (${event.access})`,
    `LOCATION:${event.space}, ${centerInfo.address.short}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];

  const blob = new Blob([icsLines.join("\r\n")], {
    type: "text/calendar;charset=utf-8",
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `los-galpones-${event.id}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Genera el enlace directo para compartir un evento por WhatsApp.
 */
export function getWhatsAppShareUrl(event) {
  const message = [
    `*${event.title}*`,
    `Centro de Arte Los Galpones · 20 Años`,
    `📅 ${event.dateLabel} · ${event.startTime}`,
    `📍 ${event.space} (${event.access})`,
    `🗺️ ${centerInfo.address.short}`,
  ].join("\n");

  return `https://wa.me/?text=${encodeURIComponent(message)}`;
}
