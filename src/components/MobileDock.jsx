import { CalendarDays, Clock, Compass, MapPin } from "lucide-react";

const dockItems = [
  { href: "#agenda", label: "Agenda", icon: CalendarDays },
  { href: "#espacios", label: "Espacios", icon: Compass },
  { href: "#como-llegar", label: "Ubicación", icon: MapPin },
  { href: "#horarios", label: "Horarios", icon: Clock },
];

export default function MobileDock() {
  return (
    <nav
      aria-label="Accesos rápidos móviles"
      className="fixed inset-x-0 bottom-4 z-30 flex justify-center px-4 sm:hidden"
    >
      <div className="flex w-full max-w-sm items-center justify-around rounded-full border border-[#1C3A2B]/15 bg-[#F6F4EF]/90 px-2 py-2 shadow-[0_12px_32px_rgba(22,24,23,0.16)] backdrop-blur-md">
        {dockItems.map(({ href, label, icon: Icon }) => (
          <a
            key={href}
            href={href}
            className="flex flex-col items-center gap-0.5 rounded-full px-3 py-1 text-[11px] font-semibold text-[#161817]/80 transition-colors active:bg-[#E3E8E1] active:text-[#1C3A2B]"
          >
            <Icon className="h-4 w-4 text-[#1C3A2B]" />
            <span>{label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
