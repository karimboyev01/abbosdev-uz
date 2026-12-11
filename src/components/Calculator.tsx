"use client";

import { useMemo, useState } from "react";
import { Check, Copy, Send } from "lucide-react";
import { Locale, PROFILE, TRANSLATIONS } from "@/data/translations";

interface CalculatorProps {
  locale: Locale;
}

export default function Calculator({ locale }: CalculatorProps) {
  const t = TRANSLATIONS[locale].calculator;
  const [typeId, setTypeId] = useState<string>(t.types[0].id);
  const [complexityId, setComplexityId] = useState<string>(t.complexities[0].id);
  const [selectedExtras, setSelectedExtras] = useState<string[]>([]);
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [note, setNote] = useState("");
  const [copied, setCopied] = useState(false);

  const toggleExtra = (id: string) => {
    setSelectedExtras((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const estimate = useMemo(() => {
    const type = t.types.find((x) => x.id === typeId) ?? t.types[0];
    const comp =
      t.complexities.find((x) => x.id === complexityId) ?? t.complexities[0];
    const extras = t.extras.filter((x) => selectedExtras.includes(x.id));

    const extraMin = extras.reduce((sum, x) => sum + x.addMin, 0);
    const extraMax = extras.reduce((sum, x) => sum + x.addMax, 0);
    const extraDays = extras.reduce((sum, x) => sum + x.days, 0);

    const minPrice = (type.min * comp.mult + extraMin).toFixed(1);
    const maxPrice = (type.max * comp.mult + extraMax).toFixed(1);
    const minDays = type.daysMin + comp.daysAdd + extraDays;
    const maxDays = type.daysMax + comp.daysAdd + extraDays;

    return { type, comp, extras, minPrice, maxPrice, minDays, maxDays };
  }, [typeId, complexityId, selectedExtras, t]);

  const buildBriefText = () => {
    const extrasList =
      estimate.extras.length > 0
        ? estimate.extras.map((e) => e.label).join(", ")
        : "-";
    return [
      `Assalomu alaykum, Abbosbek! (${PROFILE.domain})`,
      `Loyiha: ${estimate.type.label}`,
      `Daraja: ${estimate.comp.label}`,
      `Qo'shimcha: ${extrasList}`,
      `Taxminiy budjet: ${estimate.minPrice}–${estimate.maxPrice} ${t.currency}`,
      `Taxminiy muddat: ${estimate.minDays}–${estimate.maxDays} ${t.days}`,
      name ? `Ism: ${name}` : "",
      contact ? `Aloqa: ${contact}` : "",
      note ? `Izoh: ${note}` : "",
    ]
      .filter(Boolean)
      .join("\n");
  };

  const handleSendTelegram = (e: React.FormEvent) => {
    e.preventDefault();
    const text = encodeURIComponent(buildBriefText());
    window.open(`${PROFILE.telegramUrl}?text=${text}`, "_blank", "noopener,noreferrer");
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(buildBriefText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <section id="calculator" className="border-b border-zinc-800/80 py-14 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-8">
          <span className="font-mono text-xs font-semibold text-blue-400">
            # {t.title}
          </span>
          <h2 className="mt-1 text-2xl font-bold text-white sm:text-3xl">
            {t.heading}
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-zinc-400">{t.subtitle}</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="dev-card space-y-6 rounded-2xl p-6 sm:p-8 lg:col-span-7">
            <div>
              <h3 className="font-mono text-xs font-bold tracking-wider text-zinc-500 uppercase">
                {t.typeLabel}
              </h3>
              <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
                {t.types.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setTypeId(item.id)}
                    className={`rounded-xl border p-3.5 text-left text-sm font-semibold transition ${
                      typeId === item.id
                        ? "border-blue-500 bg-blue-500/15 text-blue-300"
                        : "border-zinc-800 bg-[#0a0a0a] text-zinc-300 hover:border-zinc-700"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-mono text-xs font-bold tracking-wider text-zinc-500 uppercase">
                {t.complexityLabel}
              </h3>
              <div className="mt-3 grid grid-cols-3 gap-2.5">
                {t.complexities.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setComplexityId(item.id)}
                    className={`rounded-xl border p-3 text-center text-xs font-semibold transition sm:text-sm ${
                      complexityId === item.id
                        ? "border-blue-500 bg-blue-500/15 text-blue-300"
                        : "border-zinc-800 bg-[#0a0a0a] text-zinc-300 hover:border-zinc-700"
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-mono text-xs font-bold tracking-wider text-zinc-500 uppercase">
                {t.extrasLabel}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {t.extras.map((item) => {
                  const active = selectedExtras.includes(item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => toggleExtra(item.id)}
                      className={`inline-flex items-center gap-1.5 rounded-xl border px-3.5 py-2 text-xs font-medium transition ${
                        active
                          ? "border-blue-500 bg-blue-500/15 text-blue-300"
                          : "border-zinc-800 bg-[#0a0a0a] text-zinc-300 hover:border-zinc-700"
                      }`}
                    >
                      <span
                        className={`inline-block h-2 w-2 rounded-full ${
                          active ? "bg-blue-400" : "bg-zinc-600"
                        }`}
                      />
                      {item.label}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <form
            onSubmit={handleSendTelegram}
            className="dev-card flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="grid grid-cols-2 gap-4 rounded-xl border border-zinc-800 bg-[#0a0a0a] p-4">
                <div>
                  <div className="text-xs text-zinc-400">{t.estimatePrice}</div>
                  <div className="mt-1 text-xl font-extrabold text-blue-400 sm:text-2xl">
                    {estimate.minPrice}–{estimate.maxPrice}{" "}
                    <span className="text-xs font-semibold text-zinc-400">
                      {t.currency}
                    </span>
                  </div>
                </div>
                <div>
                  <div className="text-xs text-zinc-400">{t.estimateTime}</div>
                  <div className="mt-1 text-xl font-extrabold text-white sm:text-2xl">
                    {estimate.minDays}–{estimate.maxDays}{" "}
                    <span className="text-xs font-semibold text-zinc-400">
                      {t.days}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-3">
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder={t.formName}
                  className="w-full rounded-xl border border-zinc-800 bg-[#0a0a0a] px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-blue-500 focus:outline-none"
                />
                <input
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder={t.formContact}
                  className="w-full rounded-xl border border-zinc-800 bg-[#0a0a0a] px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-blue-500 focus:outline-none"
                />
                <textarea
                  rows={3}
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder={t.formNote}
                  className="w-full rounded-xl border border-zinc-800 bg-[#0a0a0a] px-4 py-2.5 text-sm text-zinc-100 placeholder-zinc-500 focus:border-blue-500 focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-blue-500"
              >
                <Send className="h-4 w-4" />
                {t.sendTelegram}
              </button>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-800 bg-[#0a0a0a] px-4 py-3 text-xs font-semibold text-zinc-200 transition hover:border-zinc-700"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-emerald-400" />
                    {t.copied}
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" />
                    {t.copyBrief}
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
