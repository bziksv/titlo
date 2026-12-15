import { OFFICE_MAP_EMBED } from "@/lib/content/contact";

/** Карта офиса (тот же конструктор, что на redbox.su/contact) */
export function OfficeYandexMap({ className }: { className?: string } = {}) {
  return (
    <div className={["bg-slate-100", className].filter(Boolean).join(" ")}>
      <iframe
        title="Офис на карте — Воронеж, Московский проспект 19"
        src={OFFICE_MAP_EMBED}
        className="h-[360px] w-full border-0 md:h-[420px]"
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      />
    </div>
  );
}
