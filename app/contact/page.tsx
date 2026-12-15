import type { Metadata } from "next";
import type { ReactNode } from "react";
import { OfficeYandexMap } from "@/components/OfficeYandexMap";
import { PageShell } from "@/components/PageShell";
import { BANK, CONTACT_LEAD, OFFICES, REQUISITES, SUPPORT } from "@/lib/content/contact";
import { canonicalMetadata } from "@/lib/seo";

export const metadata: Metadata = {
  ...canonicalMetadata("/contact/"),
  title: "Контакты",
  description: "Контакты Титло: офис в Воронеже, поддержка, реквизиты.",
};

function telHref(phone: string): string {
  return `tel:${phone.replace(/[^\d+]/g, "")}`;
}

function InfoRow({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-0.5 border-b border-slate-100 py-3 last:border-0 sm:flex-row sm:gap-6">
      <dt className="w-36 shrink-0 text-sm font-medium text-slate-500">{label}</dt>
      <dd className="min-w-0 text-base text-slate-900">{children}</dd>
    </div>
  );
}

function ContactCard({
  title,
  eyebrow,
  children,
}: {
  title: string;
  eyebrow?: string;
  children: ReactNode;
}) {
  return (
    <section className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/50">
      <div className="border-b border-slate-100 bg-gradient-to-r from-brand-50/80 via-white to-slate-50 px-6 py-5 md:px-8">
        {eyebrow ? (
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">{eyebrow}</p>
        ) : null}
        <h2 className={`text-xl font-bold tracking-tight text-slate-900 ${eyebrow ? "mt-1" : ""}`}>
          {title}
        </h2>
      </div>
      <div className="px-6 py-2 md:px-8 md:py-3">{children}</div>
    </section>
  );
}

export default function ContactPage() {
  const office = OFFICES[0];

  return (
    <PageShell title="Контакты" lead={CONTACT_LEAD}>
      <div className="grid gap-6 lg:grid-cols-2 lg:gap-8">
        <ContactCard title="Поддержка сервиса" eyebrow="Связаться">
          <dl>
            <InfoRow label="Режим работы">{SUPPORT.hours}</InfoRow>
            <InfoRow label="Телефон">
              <a href={telHref(SUPPORT.phone)} className="font-medium text-brand-600 hover:text-brand-700">
                {SUPPORT.phone}
              </a>
            </InfoRow>
            <InfoRow label="E-mail">
              <a href={`mailto:${SUPPORT.email}`} className="font-medium text-brand-600 hover:text-brand-700">
                {SUPPORT.email}
              </a>
            </InfoRow>
          </dl>
        </ContactCard>

        <ContactCard title={office.name} eyebrow="Центральный офис · Воронеж">
          <dl>
            <InfoRow label="Адрес">{office.address}</InfoRow>
            <InfoRow label="Режим работы">{office.hours}</InfoRow>
            <InfoRow label="Телефон">
              <a href={telHref(office.phone)} className="font-medium text-brand-600 hover:text-brand-700">
                {office.phone}
              </a>
            </InfoRow>
          </dl>
        </ContactCard>
      </div>

      <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-sm shadow-slate-200/50 lg:mt-8">
        <div className="border-b border-slate-100 px-6 py-4 md:px-8">
          <h2 className="text-lg font-bold text-slate-900">Как добраться</h2>
          <p className="mt-1 text-sm text-slate-500">{office.address}</p>
        </div>
        <OfficeYandexMap />
      </div>

      <div className="mt-6 grid gap-6 lg:mt-8 lg:grid-cols-2 lg:gap-8">
        <ContactCard title="Реквизиты" eyebrow="Организация">
          <dl>
            <InfoRow label="Организация">{REQUISITES.org}</InfoRow>
            <InfoRow label="ИНН">
              <span className="font-mono text-[0.95rem] tracking-wide">{REQUISITES.inn}</span>
            </InfoRow>
            <InfoRow label="ОГРНИП">
              <span className="font-mono text-[0.95rem] tracking-wide">{REQUISITES.ogrnip}</span>
            </InfoRow>
            <InfoRow label="Адрес">{REQUISITES.address}</InfoRow>
          </dl>
        </ContactCard>

        <ContactCard title="Банковские реквизиты" eyebrow="Оплата">
          <dl>
            <InfoRow label="Расчётный счёт">
              <span className="break-all font-mono text-[0.95rem] tracking-wide">{BANK.account}</span>
            </InfoRow>
            <InfoRow label="Банк">{BANK.bank}</InfoRow>
            <InfoRow label="Корр. счёт">
              <span className="break-all font-mono text-[0.95rem] tracking-wide">{BANK.corr}</span>
            </InfoRow>
            <InfoRow label="БИК">
              <span className="font-mono text-[0.95rem] tracking-wide">{BANK.bik}</span>
            </InfoRow>
          </dl>
        </ContactCard>
      </div>
    </PageShell>
  );
}
