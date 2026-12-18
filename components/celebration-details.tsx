"use client";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const WEDDING_DATE = new Date("2027-04-24T17:00:00Z");

const timeline = [
  { year: "2019", title: "A chance hello", text: "Isata and Daniel met over coffee after a mutual friend insisted they would get along. One long conversation became the beginning of everything." },
  { year: "2023", title: "The question", text: "At sunset, surrounded by the people and places that shaped them, Daniel asked Isata to make their next chapter official." },
  { year: "2027", title: "The celebration", text: "Now, with immense gratitude, they invite you to witness the promise they are making to one another." }
];
const party = [
  { role: "Maid of honour", name: "Fatmata Conteh", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=480&q=85" },
  { role: "Best man", name: "David Koroma", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=480&q=85" },
  { role: "Bridesmaid", name: "Mariam Sesay", image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=480&q=85" },
  { role: "Groomsman", name: "Abdul Kamara", image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=480&q=85" }
];
const gallery = [
  "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1606216794074-735e91aa2c92?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1583939003579-730e3918a45a?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1519671482749-fd09be7ccebf?auto=format&fit=crop&w=1000&q=85",
  "https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&w=1400&q=90",
  "https://images.unsplash.com/photo-1537633552985-df8429e8048b?auto=format&fit=crop&w=1400&q=90",
  "https://images.unsplash.com/photo-1465495976277-4387d4b0e4a6?auto=format&fit=crop&w=1400&q=90",
  "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=1400&q=90"
];
const visibleGalleryCount = 8;
const dressCodeColors = [
  { name: "Burnt Orange", color: "#CC5500" },
  { name: "Rust", color: "#B7410E" },
  { name: "Chocolate Brown", color: "#3E2723" },
  { name: "Cognac", color: "#9A463D" },
  { name: "Chestnut", color: "#954535" },
  { name: "Champagne Gold", color: "#F7E7CE" },
  { name: "Warm Champagne", color: "#E8D5B7" },
  { name: "Muted Gold", color: "#D4AF7A" },
];
const schedule = [
  { time: "12:30 PM", label: "Wedding ceremony", venue: "Kingdom of Jehovah's Witnesses", address: "10 Lunar Street", text: "Join us as Isata and Daniel exchange their vows." },
  { time: "5:00 PM", label: "Wedding dinner", venue: "", address: "", text: "Join us for dinner as we celebrate Isata and Daniel." }
];

type TabKey = "story" | "gallery" | "party";

const tabs: { key: TabKey; label: string; icon: string }[] = [
  { key: "story", label: "Our Story", icon: "✦" },
  { key: "gallery", label: "Gallery", icon: "❋" },
  { key: "party", label: "Entourage", icon: "❀" }
];

function CountdownTimer() {
  const [now, setNow] = useState(Date.now());
  useEffect(() => { const id = setInterval(() => setNow(Date.now()), 1000); return () => clearInterval(id); }, []);
  const diff = Math.max(0, WEDDING_DATE.getTime() - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
  const minutes = Math.floor(diff / (1000 * 60)) % 60;
  const seconds = Math.floor(diff / 1000) % 60;
  const units = [
    { value: days, label: "Days" },
    { value: hours, label: "Hours" },
    { value: minutes, label: "Minutes" },
    { value: seconds, label: "Seconds" }
  ];
  return (
    <div className="mt-8 flex justify-center gap-3 sm:gap-5">
      {units.map((u) => (
        <div key={u.label} className="w-20 rounded-xl border border-[#c96b3c]/20 bg-[#352319] py-4 text-center shadow-lg sm:w-24">
          <p className="font-serif text-3xl text-[#f5efe6] sm:text-4xl">{String(u.value).padStart(2, "0")}</p>
          <p className="mt-1 text-[9px] font-semibold uppercase tracking-[.2em] text-[#c96b3c]">{u.label}</p>
        </div>
      ))}
    </div>
  );
}

export default function CelebrationDetails() {
  const [activeTab, setActiveTab] = useState<TabKey>("story");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setLightboxIndex(null);
      if (event.key === "ArrowRight") setLightboxIndex(index => index === null ? null : (index + 1) % gallery.length);
      if (event.key === "ArrowLeft") setLightboxIndex(index => index === null ? null : (index - 1 + gallery.length) % gallery.length);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [lightboxIndex !== null]);

  return (
    <div className="mx-auto mt-28 max-w-[46rem] space-y-24 border-t border-[#c96b3c]/15 pt-16 pb-8">

      {/* Countdown */}
      <section>
        <div className="text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[.38em] text-[#c96b3c]">Save the date</p>
          <h2 className="mt-3 font-serif text-4xl text-[#f5efe6]">Counting down to forever</h2>
          <p className="mt-3 text-sm text-[#c1a58f]">{WEDDING_DATE.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })}</p>
        </div>
        <CountdownTimer />
        <div className="relative mt-8 w-full bg-[#f8f0e5] p-3 shadow-[0_12px_32px_rgba(0,0,0,.35)] sm:p-4">
          <div className="absolute inset-1.5 border border-[#c96b3c]/50 sm:inset-2" />
          <div className="absolute inset-2.5 border border-[#c96b3c]/20 sm:inset-3.5" />
          <span className="absolute left-2 top-1 z-10 font-serif text-lg text-[#c96b3c] sm:left-3 sm:top-2">❧</span>
          <span className="absolute right-2 top-1 z-10 -scale-x-100 font-serif text-lg text-[#c96b3c] sm:right-3 sm:top-2">❧</span>
          <span className="absolute bottom-1 left-2 z-10 rotate-180 font-serif text-lg text-[#c96b3c] sm:bottom-2 sm:left-3">❧</span>
          <span className="absolute bottom-1 right-2 z-10 rotate-180 scale-x-[-1] font-serif text-lg text-[#c96b3c] sm:bottom-2 sm:right-3">❧</span>
          <img
            src={gallery[0]}
            alt="A wedding-day moment for Isata and Daniel"
            className="aspect-[1.45/1] w-full border border-[#c96b3c]/25 object-cover sm:aspect-[1.8/1]"
          />
        </div>
      </section>

      {/* Schedule */}
      <section>
        <div className="text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[.38em] text-[#c96b3c]">The day</p>
          <h2 className="mt-3 font-serif text-4xl text-[#f5efe6]">Wedding day</h2>
        </div>
        <div className="mt-9 space-y-4">
          {schedule.map((item, index) => (
            <motion.article key={item.label} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .4 }} transition={{ delay: index * .08 }} className="relative overflow-hidden rounded-2xl border border-[#c96b3c]/30 bg-gradient-to-br from-[#493024] to-[#2b1c14] p-5 shadow-[0_12px_28px_rgba(0,0,0,.2)]">
              <span aria-hidden="true" className="pointer-events-none absolute -right-2 -top-4 text-6xl text-[#c96b3c]/15">❀</span>
              <span aria-hidden="true" className="pointer-events-none absolute -bottom-5 -left-2 rotate-45 text-6xl text-[#e8d5b7]/10">❀</span>
              <div className="relative flex items-center gap-4 border-b border-[#e8d5b7]/15 pb-4">
                <span aria-hidden="true" className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-[#e8d5b7]/40 text-xl text-[#e8d5b7]">❀</span>
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[.25em] text-[#c1a58f]">You are invited to</p>
                  <h3 className="mt-1 font-serif text-xl text-[#f5efe6]">{item.label}</h3>
                </div>
                <p className="ml-auto shrink-0 font-serif text-lg text-[#e8d5b7]">{item.time}</p>
              </div>
              <div className="relative pl-[3.75rem] pt-3">
                <p className="text-sm leading-6 text-[#c1a58f]">{item.text}</p>
                {item.venue && <p className="mt-2 text-sm font-medium text-[#f5efe6]">{item.venue}</p>}
                {item.address && <p className="mt-1 text-xs tracking-wide text-[#c1a58f]">{item.address}</p>}
              </div>
            </motion.article>
          ))}
        </div>
        <div className="relative mx-auto mt-7 flex min-h-28 max-w-sm flex-col items-center justify-center overflow-hidden rounded-[50%] border border-double border-[#e8d5b7]/80 bg-[#352319] px-5 py-6 text-center shadow-[0_10px_28px_rgba(0,0,0,.25)]">
          <div className="pointer-events-none absolute inset-1.5 rounded-[50%] border border-[#c96b3c]/60" />
          <span aria-hidden="true" className="absolute left-4 text-xl text-[#e8d5b7]">❀</span>
          <span aria-hidden="true" className="absolute right-4 -scale-x-100 text-xl text-[#e8d5b7]">❀</span>
          <p className="relative text-[9px] font-semibold uppercase tracking-[.3em] text-[#e8d5b7]">Dinner time</p>
          <p className="relative mt-2 font-serif text-2xl italic text-[#f8f0e5]">5:00 PM</p>
        </div>
      </section>

      {/* Dress code */}
      <section>
        <div className="text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[.38em] text-[#c96b3c]">Dress code</p>
          <h2 className="mt-3 font-serif text-4xl text-[#f5efe6]">Garden party elegance</h2>
          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-[#c1a58f]">
            We would love to see you in warm, earthy tones — burnt orange, brown, or champagne gold.
            Gentlemen: linen suits encouraged. Ladies: midi or floor-length dresses. No jeans, please.
          </p>
        </div>
        <div className="mt-7 flex flex-wrap justify-center gap-4">
          {dressCodeColors.map(({ name, color }) => (
            <span key={name} className="group relative" title={name}>
              <span
                aria-label={name}
                className="block h-10 w-10 rounded-full border border-white/50 shadow-[0_3px_10px_rgba(0,0,0,.3)] ring-1 ring-black/20"
                style={{ backgroundColor: color }}
              />
              <span className="sr-only">{name}</span>
            </span>
          ))}
        </div>
      </section>

      {/* Tabbed sections: Our Story / Gallery / Entourage */}
      <section>
        <div className="text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[.38em] text-[#c96b3c]">Celebrate with us</p>
          <h2 className="mt-3 font-serif text-4xl text-[#f5efe6]">Moments & memories</h2>
        </div>

        {/* Tab bar */}
        <div className="mx-auto mt-10 flex max-w-md justify-center gap-1 rounded-full border border-[#c96b3c]/20 bg-[#352319] p-1.5 shadow-lg">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`relative flex-1 rounded-full px-4 py-2.5 text-xs font-semibold uppercase tracking-wider transition-colors duration-300 ${activeTab === tab.key ? "text-[#21150f]" : "text-[#c1a58f] hover:text-[#f5efe6]"}`}
            >
              {activeTab === tab.key && (
                <motion.span layoutId="tab-pill" className="absolute inset-0 rounded-full bg-[#c96b3c]" transition={{ type: "spring", stiffness: 300, damping: 30 }} />
              )}
              <span className="relative z-10">{tab.icon} {tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div className="mt-12">
          <AnimatePresence mode="wait">
            {activeTab === "story" && (
              <motion.div key="story" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: .35 }}>
                <div className="relative mx-auto max-w-xl border-l-2 border-[#c96b3c]/30 pl-8 sm:pl-12">
                  {timeline.map((item, index) => (
                    <motion.article key={item.year} initial={{ opacity: 0, x: -18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: .4 }} transition={{ delay: index * .12 }} className="relative pb-10 last:pb-0">
                      <span className="absolute -left-[38px] top-1 h-5 w-5 rounded-full border-4 border-[#21150f] bg-[#c96b3c] sm:-left-[58px]" />
                      <p className="text-[10px] font-bold tracking-[.24em] text-[#c96b3c]">{item.year}</p>
                      <h3 className="mt-1 font-serif text-2xl text-[#f5efe6]">{item.title}</h3>
                      <p className="mt-2 text-sm leading-7 text-[#c1a58f]">{item.text}</p>
                    </motion.article>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === "gallery" && (
              <motion.div key="gallery" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: .35 }}>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {gallery.slice(0, visibleGalleryCount).map((image, index) => (
                    <motion.button
                      key={image}
                      type="button"
                      aria-label={`View gallery image ${index + 1}`}
                      onClick={() => setLightboxIndex(index)}
                      initial={{ opacity: 0, scale: .94 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: (index % 6) * .06 }}
                      className={`group relative aspect-square cursor-pointer overflow-hidden rounded-lg shadow-md ${index === 0 ? "col-span-2 row-span-2" : ""}`}
                    >
                      <img src={image} alt={`Wedding memory ${index + 1}`} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <span className="absolute inset-0 grid place-items-center bg-black/0 text-3xl text-white opacity-0 transition-all group-hover:bg-black/30 group-hover:opacity-100" aria-hidden="true">⌕</span>
                    </motion.button>
                  ))}
                </div>
                {gallery.length > visibleGalleryCount && (
                  <div className="mt-5 text-center">
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(visibleGalleryCount)}
                      className="rounded-full border border-[#c96b3c]/50 px-6 py-3 text-[10px] font-semibold uppercase tracking-[.22em] text-[#c96b3c] transition hover:bg-[#c96b3c] hover:text-[#21150f]"
                    >
                      View more photos
                    </button>
                  </div>
                )}
                <div className="mt-6 overflow-hidden border border-[#c96b3c]/20 bg-stone-900 shadow-xl">
                  <div className="aspect-video">
                    <iframe className="h-full w-full" src="https://www.youtube-nocookie.com/embed/Scxs7L0vhZ4?rel=0" title="Isata and Daniel's engagement film" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === "party" && (
              <motion.div key="party" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: .35 }}>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
                  {party.map(person => (
                    <motion.article
                      key={person.name}
                      initial={{ opacity: 0, y: 14 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      className="rounded-2xl border border-[#c96b3c]/25 bg-[#352319] px-3 py-6 text-center shadow-xl"
                    >
                      <img
                        src={person.image}
                        alt={person.name}
                        className="mx-auto h-20 w-20 rounded-full border-4 border-[#c96b3c]/50 object-cover shadow-lg sm:h-24 sm:w-24"
                      />
                      <p className="mt-4 text-[9px] uppercase tracking-[.18em] text-[#c96b3c]">{person.role}</p>
                      <h3 className="mt-2 font-serif text-lg italic text-[#f5efe6]">{person.name}</h3>
                    </motion.article>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* Venue map */}
      <section>
        <div className="text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[.38em] text-[#c96b3c]">Venue</p>
          <h2 className="mt-3 font-serif text-4xl text-[#f5efe6]">Getting there</h2>
          <p className="mt-3 text-sm text-[#c1a58f]">The Grand Garden Estate, Freetown, Sierra Leone</p>
        </div>
        <div className="mt-7 overflow-hidden rounded-xl border border-[#c96b3c]/20 shadow-md">
          <iframe
            title="Venue map"
            src="https://www.openstreetmap.org/export/embed.html?bbox=-13.28%2C8.46%2C-13.22%2C8.50&layer=mapnik&marker=8.48%2C-13.25"
            className="h-80 w-full"
            loading="lazy"
          />
        </div>
        <div className="mt-5 flex justify-center">
          <a href="https://www.openstreetmap.org/?mlat=8.48&mlon=-13.25#map=15/8.48/-13.25" target="_blank" rel="noopener noreferrer" className="border border-[#c96b3c] px-6 py-3 text-[11px] font-semibold uppercase tracking-[.2em] text-[#c96b3c] transition hover:bg-[#c96b3c] hover:text-[#21150f]">
            Get directions
          </a>
        </div>
      </section>

      {lightboxIndex !== null && typeof document !== "undefined" && createPortal(
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Wedding photo gallery"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[100] flex justify-center pointer-events-none"
          >
          <div className="relative flex h-[100svh] w-[min(100vw,28rem)] items-center justify-center overflow-hidden bg-[#160e0a]/95 p-4 backdrop-blur-sm pointer-events-auto">
            <button
              type="button"
              aria-label="Close photo viewer"
              onClick={() => setLightboxIndex(null)}
              className="absolute right-4 top-4 z-10 grid h-11 w-11 place-items-center rounded-full border border-white/30 text-3xl text-white transition hover:bg-white/15"
            >
              ×
            </button>
            <button
              type="button"
              aria-label="Previous photo"
              onClick={event => {
                event.stopPropagation();
                setLightboxIndex(index => index === null ? null : (index - 1 + gallery.length) % gallery.length);
              }}
              className="absolute left-2 z-10 grid h-11 w-11 place-items-center rounded-full bg-black/40 text-2xl text-white transition hover:bg-black/70 sm:left-6"
            >
              ‹
            </button>
            <figure className="flex max-h-full max-w-full flex-col items-center" onClick={event => event.stopPropagation()}>
              <img
                src={gallery[lightboxIndex]}
                alt={`Wedding memory ${lightboxIndex + 1}`}
                className="max-h-[78svh] max-w-full rounded-lg object-contain shadow-2xl"
              />
              <figcaption className="mt-4 text-xs tracking-[.2em] text-[#f8f0e5]/80">
                {lightboxIndex + 1} / {gallery.length}
              </figcaption>
            </figure>
            <button
              type="button"
              aria-label="Next photo"
              onClick={event => {
                event.stopPropagation();
                setLightboxIndex(index => index === null ? null : (index + 1) % gallery.length);
              }}
              className="absolute right-2 z-10 grid h-11 w-11 place-items-center rounded-full bg-black/40 text-2xl text-white transition hover:bg-black/70 sm:right-6"
            >
              ›
            </button>
          </div>
          </motion.div>,
          document.body
      )}
    </div>
  );
}