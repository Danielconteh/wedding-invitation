"use client";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { QRCodeSVG } from "qrcode.react";
import { FormEvent, useEffect, useLayoutEffect, useRef, useState } from "react";
import CelebrationDetails from "@/components/celebration-details";
import MemoryWall from "@/components/memory-wall";
import MusicPlayer from "@/components/music-player";
import type { Household } from "@/lib/types";

const weddingNames = ["Daniel Okentu Conteh", "&", "Isata Monjama Sheriff"];
type Props = { passcode: string };

function WeddingFloral({ className = "" }: { className?: string }) {
  return (
    <img
      src="/images/floral-side.png"
      alt=""
      className={className}
    />
  );
}

export default function InvitationExperience({ passcode }: Props) {
  const [household, setHousehold] = useState<Household | null>(null);
  const [opened, setOpened] = useState(false), [showRsvp, setShowRsvp] = useState(false), [saved, setSaved] = useState(false), [saving, setSaving] = useState(false), [error, setError] = useState("");
  const [attendance, setAttendance] = useState<Record<string, boolean>>({});
  const [plusOnes, setPlusOnes] = useState<Record<string, boolean>>({});
  const envelope = useRef<HTMLDivElement>(null), flap = useRef<HTMLDivElement>(null), seal = useRef<HTMLButtonElement>(null), letter = useRef<HTMLDivElement>(null), leftHalf = useRef<HTMLDivElement>(null), rightHalf = useRef<HTMLDivElement>(null), sparkle = useRef<HTMLDivElement>(null), frontFloral = useRef<HTMLImageElement>(null), openTimeline = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => { let live = true; fetch(`/api/gate/verify?code=${encodeURIComponent(passcode)}`).then(async response => ({ response, data: await response.json() })).then(({ response, data }) => { if (!response.ok) throw new Error(data.error); if (live) setHousehold(data.household); }).catch(() => live && setError("This invitation could not be found. Please check the link you received.")); return () => { live = false; }; }, [passcode]);

  useLayoutEffect(() => {
    if (!household || !envelope.current || !flap.current || !seal.current || !letter.current || !leftHalf.current || !rightHalf.current || !frontFloral.current) return;
    const context = gsap.context(() => {
      gsap.set(letter.current, { y: -35, scale: .97, opacity: 0 });
      gsap.set(seal.current, { scale: 1, opacity: 1, rotate: 0 });
      gsap.set(frontFloral.current, { opacity: 1 });
      const tl = gsap.timeline({ paused: true, defaults: { ease: "power3.inOut" } });
      tl.to(seal.current, { scale: 0, opacity: 0, rotate: 35, duration: 0.35, ease: "power2.in" })
        .fromTo(sparkle.current, { scale: 0, opacity: 1 }, { scale: 2.5, opacity: 0, duration: 0.6, ease: "power2.out" }, "-=0.1")
        .to(flap.current, { scaleY: 0, opacity: 0, duration: 0.65, transformOrigin: "top center", ease: "power3.in" }, "-=0.2")
        .to(leftHalf.current, { x: -220, y: 55, rotate: -6, opacity: 0, duration: 0.8 }, "-=0.2")
        .to(rightHalf.current, { x: 220, y: 55, rotate: 6, opacity: 0, duration: 0.8 }, "<")
        .to(frontFloral.current, { opacity: 0, duration: 0.45 }, "<")
        .to(envelope.current, {
          height: () => `${Math.max(letter.current?.scrollHeight ?? 0, envelope.current?.clientHeight ?? 0) + 32}px`,
          duration: 1.1,
          ease: "power3.out",
        }, "-=0.6")
        .to(letter.current, { y: 0, scale: 1, opacity: 1, duration: 1.1, ease: "power3.out" }, "<");
      openTimeline.current = tl;
    }, envelope);
    return () => {
      openTimeline.current = null;
      context.revert();
    };
  }, [Boolean(household)]);

  function toggleEnvelope() {
    if (opened) openTimeline.current?.reverse();
    else openTimeline.current?.play();
    setOpened(current => !current);
  }

  async function submit(event: FormEvent<HTMLFormElement>) { if (!household) return; event.preventDefault(); setSaving(true); setError(""); const form = new FormData(event.currentTarget); const guests = household.guests.map(guest => ({ ...guest, attending: attendance[guest.id] ?? guest.attending, plus_one_attending: plusOnes[guest.id] ?? guest.plus_one_attending, dietary_requirements: String(form.get(`diet-${guest.id}`) ?? "") })); try { const response = await fetch(`/api/households/${household.passcode}`, { method: "PATCH", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ guests }) }); const updated = await response.json(); if (!response.ok) throw new Error(updated.error); setHousehold(updated); setSaved(true); } catch (cause) { setError(cause instanceof Error ? cause.message : "Unable to save your RSVP."); } finally { setSaving(false); } }
  if (!household) return <main className="invitation-frame grid min-h-[100svh] place-items-center bg-[#21150f] px-6 text-center text-[#f7f1e7]"><div role={error ? "alert" : "status"} aria-label={error ? undefined : "Loading invitation"}>{error ? <p className="font-serif text-xl italic">{error}</p> : <span aria-hidden="true" className="block h-10 w-10 animate-spin rounded-full border-2 border-[#c96b3c]/30 border-t-[#c96b3c]" />}</div></main>;
  const selected = household.guests.filter(g => attendance[g.id] ?? g.attending).length;
  const qrPayload = JSON.stringify({ type: "wedding-gate-pass", passcode: household.passcode });
  return (
    <main className="invitation-frame relative mx-auto min-h-[100svh] w-full max-w-[28rem] overflow-hidden bg-[#21150f] text-[#f5efe6] shadow-[0_0_48px_rgba(0,0,0,.12)] selection:bg-[#c96b3c] selection:text-[#21150f]">
      {/* Ambient starfield / texture background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(201,107,60,.12),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(201,107,60,.08),transparent_50%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[.3] [background-image:radial-gradient(rgba(201,107,60,.15)_.6px,transparent_.6px)] [background-size:12px_12px]" />

      <div className="relative mx-auto w-full max-w-[28rem] px-4 py-12 sm:py-20">
        {/* Header */}
        <motion.header initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease: "easeOut" }} className="text-center">
          <motion.p initial={{ opacity: 0, letterSpacing: "0.2em" }} animate={{ opacity: 1, letterSpacing: ".45em" }} transition={{ duration: 1.2 }} className="text-[10px] font-light uppercase tracking-[.45em] text-[#c96b3c]">
            Together with their families
          </motion.p>
          <motion.h1 initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: .2 }} className="mt-6 font-serif text-5xl font-light italic tracking-tight text-[#f5efe6] sm:text-6xl">
            Isata <span className="mx-2 text-3xl text-[#c96b3c] sm:text-4xl">&</span> Daniel
          </motion.h1>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: 1, delay: .4 }} className="mx-auto mt-7 flex items-center justify-center gap-4">
            <span className="h-px w-20 bg-gradient-to-r from-transparent via-[#c96b3c] to-transparent" />
            <motion.span animate={{ rotate: [0, 180, 360] }} transition={{ duration: 8, repeat: Infinity, ease: "linear" }} className="text-[#c96b3c] text-lg">✦</motion.span>
            <span className="h-px w-20 bg-gradient-to-r from-transparent via-[#c96b3c] to-transparent" />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: .6 }}
            className="relative mx-auto mt-7 flex min-h-32 max-w-sm flex-col items-center justify-center rounded-[50%] border border-double border-[#e8d5b7]/80 bg-[#352319]/80 px-8 py-6 text-center shadow-[0_8px_24px_rgba(0,0,0,.2)]"
          >
            <span className="pointer-events-none absolute inset-1.5 rounded-[50%] border border-[#c96b3c]/50" />
            <span aria-hidden="true" className="absolute -top-3 text-lg text-[#e8d5b7]">❀</span>
            <span aria-hidden="true" className="absolute -bottom-3 rotate-180 text-lg text-[#e8d5b7]">❀</span>
            <span className="relative text-[9px] font-semibold uppercase tracking-[.32em] text-[#e8d5b7]">Date</span>
            <span className="relative mt-1 font-serif text-2xl italic text-[#f8f0e5]">April 24, 2027</span>
            <span className="relative mt-1 text-xs tracking-[.16em] text-[#c1a58f]">Saturday</span>
          </motion.div>
        </motion.header>

        {/* Cinematic split-open envelope */}
        <section className="mt-16 [perspective:2000px] sm:mt-20">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: .4 }}
            ref={envelope}
            className="relative mx-auto h-[26rem] w-full max-w-full cursor-pointer [transform-style:preserve-3d] sm:h-[28rem]"
            onClick={event => {
              if (event.target instanceof Element && event.target.closest("[data-envelope-surface]")) toggleEnvelope();
            }}
          >
            {/* Soft glow behind envelope */}
            <div className="absolute -inset-8 rounded-full bg-[radial-gradient(circle,rgba(201,107,60,.12),transparent_70%)] blur-2xl" />

            {/* Sparkle burst on open */}
            <div ref={sparkle} className="pointer-events-none absolute left-1/2 top-1/2 z-40 -translate-x-1/2 -translate-y-1/2 opacity-0">
              <div className="relative h-40 w-40">
                {Array.from({ length: 8 }).map((_, i) => (
                  <span key={i} className="absolute left-1/2 top-1/2 h-1 w-1 rounded-full bg-[#c96b3c]" style={{ transform: `rotate(${i * 45}deg) translateY(-70px)` }} />
                ))}
              </div>
            </div>

            {/* Letter */}
            <motion.article
              ref={letter}
              initial={false}
              className="absolute inset-x-[3%] top-3 z-30 overflow-hidden rounded-lg border border-[#c96b3c]/40 bg-[#f8f0e5] shadow-[0_30px_70px_rgba(0,0,0,.38)]"
            >
              {/* Decorative border */}
              <div className="pointer-events-none absolute inset-0 m-2 rounded-md border border-[#c96b3c]/40 sm:m-3" />
              <div className="pointer-events-none absolute inset-0 m-3 rounded-md border border-[#c96b3c]/20 sm:m-4" />
              {/* Corner florals */}

              <WeddingFloral className="absolute inset-y-0 left-0 z-0 h-full w-16 object-cover object-left [clip-path:ellipse(100%_58%_at_0%_50%)] sm:w-20" />
              <div className="pointer-events-none absolute inset-y-3 left-16 z-0 border-r border-[#c96b3c]/25 sm:left-20" />
              <div className="relative z-10 ml-16 px-3 py-8 text-center sm:ml-20 sm:px-6 sm:py-10">
                <p className="text-[9px] font-semibold uppercase tracking-[.24em] text-[#9a5232] sm:text-[10px] sm:tracking-[.35em]">
                  Together with their families
                </p>
                <div className="mt-5 space-y-0.5 text-[#3b271c]">
                  <p className="invitation-script break-words text-[1.65rem] leading-tight sm:text-3xl">{weddingNames[0]}</p>
                  <p className="invitation-script text-2xl leading-tight sm:text-3xl">&</p>
                  <p className="invitation-script break-words text-[1.65rem] leading-tight sm:text-3xl">{weddingNames[2]}</p>
                </div>
                <p className="invitation-readable mx-auto mt-5 max-w-[17rem] text-xs leading-5 text-[#765948] sm:text-sm">
                  Joyfully invite you to share in the celebration of their wedding.
                </p>
                <div className="mx-auto mt-5 max-w-[17rem] rounded-full border border-[#c96b3c]/60 bg-[#f8f0e5] px-3 py-2.5 text-[#3b271c] shadow-sm">
                  <p className="invitation-readable text-[10px] font-semibold sm:text-xs">Saturday, April 24, 2027</p>
                </div>
                <div className="invitation-readable mt-5 space-y-1 text-[11px] leading-5 text-[#3b271c] sm:text-xs">
                  <p><span className="font-semibold uppercase tracking-[.12em]">Ceremony</span> · 12:30pm</p>
                  <p>10 Lunar Street, Kissy</p>
                  <p>Kingdom Hall of Jehovah's Witnesses, Freetown</p>
                </div>
                <motion.button
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: opened ? 1.8 : 0 }}
                  type="button"
                  onClick={event => { event.stopPropagation(); setShowRsvp(true); }}
                  className="invitation-readable mt-5 inline-flex w-full max-w-[13rem] items-center justify-center gap-2 rounded-full border border-[#c96b3c] bg-[#c96b3c] px-4 py-2.5 text-[10px] font-semibold uppercase tracking-[.16em] text-[#21150f] transition-all duration-300 hover:bg-transparent hover:text-[#c96b3c]"
                >
                  RSVP
                </motion.button>
              </div>
            </motion.article>

            {/* Envelope - split into left and right halves */}
            <div className="absolute inset-x-0 bottom-0 z-10 h-[20rem] sm:h-[21rem]">
              {/* Left half */}
              <div ref={leftHalf} data-envelope-surface className="absolute inset-y-0 left-0 w-1/2 overflow-hidden rounded-l-lg border border-[#c96b3c]/30 bg-[linear-gradient(160deg,#493024_0%,#2f1e15_100%)] shadow-[0_30px_60px_rgba(0,0,0,.6)]">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,107,60,.08),transparent_70%)]" />
                <div className="absolute inset-0 opacity-[.15] [background-image:repeating-linear-gradient(45deg,transparent,transparent_12px,rgba(201,107,60,.2)_12px,rgba(201,107,60,.2)_13px)]" />
                <span data-envelope-surface className="absolute left-4 bottom-12 text-4xl text-[#d0a578]/90">❀</span>
                <span data-envelope-surface className="absolute right-4 top-12 -scale-x-100 text-4xl text-[#d0a578]/90">❀</span>
                <div className="absolute left-4 top-4 h-8 w-8 border-l-2 border-t-2 border-[#c96b3c]/50" />
                <div className="absolute bottom-4 left-4 h-8 w-8 border-b-2 border-l-2 border-[#c96b3c]/50" />
              </div>
              {/* Right half */}
              <div ref={rightHalf} data-envelope-surface className="absolute inset-y-0 right-0 w-1/2 overflow-hidden rounded-r-lg border border-[#c96b3c]/30 bg-[linear-gradient(160deg,#493024_0%,#2f1e15_100%)] shadow-[0_30px_60px_rgba(0,0,0,.6)]">
                <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(201,107,60,.08),transparent_70%)]" />
                <div className="absolute inset-0 opacity-[.15] [background-image:repeating-linear-gradient(45deg,transparent,transparent_12px,rgba(201,107,60,.2)_12px,rgba(201,107,60,.2)_13px)]" />
                <span data-envelope-surface className="absolute right-4 bottom-12 text-4xl text-[#d0a578]/90">❀</span>
                <span data-envelope-surface className="absolute left-4 top-12 text-4xl text-[#d0a578]/90">❀</span>
                <div className="absolute right-4 top-4 h-8 w-8 border-r-2 border-t-2 border-[#c96b3c]/50" />
                <div className="absolute bottom-4 right-4 h-8 w-8 border-b-2 border-r-2 border-[#c96b3c]/50" />
              </div>
            </div>

            <img
              src="/images/floral-banner.png"
              alt=""
              data-envelope-surface
              ref={frontFloral}
              className="absolute bottom-2 left-1/2 z-20 h-24 w-[92%] -translate-x-1/2 object-cover object-[center_68%] drop-shadow-[0_2px_8px_rgba(0,0,0,.35)]"
            />

            {/* Flap */}
            <div ref={flap} data-envelope-surface className="absolute inset-x-0 top-0 z-20 h-[19rem] origin-top [transform-style:preserve-3d]">
              <div className="absolute inset-0 [clip-path:polygon(0_0,100%_0,50%_100%)] bg-[linear-gradient(180deg,#493024_0%,#2f1e15_60%,#21150f_100%)] [backface-visibility:hidden] border-t border-l border-r border-[#c96b3c]/30" />
              <div className="absolute inset-0 [clip-path:polygon(0_0,100%_0,50%_100%)] bg-[linear-gradient(180deg,#563726_0%,#493024_100%)] [transform:rotateX(180deg)] [backface-visibility:hidden]" />
              <div className="absolute left-1/2 top-[52%] z-10 h-px w-24 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#c96b3c]/40 to-transparent" />
            </div>

            {/* Wax seal */}
              <motion.button
                ref={seal}
                aria-label={opened ? "Close invitation" : "Open invitation"}
                aria-expanded={opened}
                className="absolute left-1/2 top-[13.5rem] z-30 -translate-x-1/2"
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: .9 }}
                onClick={event => { event.stopPropagation(); toggleEnvelope(); }}
              >
                <span className="relative grid h-20 w-20 place-items-center">
                  <span className="absolute inset-0 rounded-full bg-[#c96b3c] p-1 shadow-[0_0_30px_rgba(201,107,60,.3)]">
                    <span className="absolute inset-1 rounded-full bg-[radial-gradient(circle_at_35%_30%,#bc5d35_0%,#783b25_70%,#4b281d_100%)] ring-1 ring-[#c96b3c]/60" />
                  </span>
                  <motion.span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_30%_25%,rgba(255,255,255,.35),transparent_60%)]" />
                  <span className="relative z-10 font-serif text-2xl italic text-[#f8e9d8]">I<span className="text-base not-italic">&</span>D</span>
                </span>
              </motion.button>
          </motion.div>

          {/* Hint text */}
            <button type="button" onClick={toggleEnvelope} className="mt-12 block w-full text-center">
              <motion.p animate={{ opacity: [.4, 1, .4], y: [0, -4, 0] }} transition={{ repeat: Infinity, duration: 2.5 }} className="text-[10px] font-semibold uppercase tracking-[.4em] text-[#c96b3c]">
                {opened ? "Tap to close the invitation" : "Tap the seal to open"}
              </motion.p>
            </button>
        </section>

        <CelebrationDetails />
        <MemoryWall />
      </div>

      {/* Floating music player */}
      <MusicPlayer />

      <AnimatePresence>
        {showRsvp && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 overflow-y-auto bg-[#21150f]/80 px-4 py-8 backdrop-blur-md"
            onClick={() => setShowRsvp(false)}
          >
            <motion.section
              initial={{ opacity: 0, y: 24, scale: .98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 24 }}
              onClick={event => event.stopPropagation()}
              className="relative mx-auto max-w-xl border border-[#c96b3c]/30 bg-[#f8f0e5] p-6 shadow-2xl sm:p-10"
            >
              <button
                className="absolute right-4 top-4 text-2xl text-[#765948] hover:text-[#3b271c]"
                onClick={() => setShowRsvp(false)}
                aria-label="Close"
              >×</button>
              <p className="text-[10px] font-semibold uppercase tracking-[.35em] text-[#c96b3c]">
                {saved ? "Your digital gate pass" : "Your response"}
              </p>
              <h2 className="mt-3 font-serif text-3xl text-[#3b271c]">
                {saved ? "We cannot wait to welcome you" : "Kindly let us know"}
              </h2>
              {!saved && (
                <p className="mt-2 text-sm text-[#765948]">
                  <strong className="text-[#3b271c]">{selected}</strong> of {household.total_seats} attending
                </p>
              )}
              {!saved && (
                <form onSubmit={submit} className="mt-7 space-y-4">
                  {household.guests.map(guest => (
                    <fieldset key={guest.id} className="border-b border-[#ded2c1] pb-4">
                      <label className="flex items-center justify-between gap-3 font-serif text-lg text-[#3b271c]">
                        <span>
                          {guest.full_name}
                          {guest.is_child && <small className="ml-2 font-sans text-[10px] uppercase tracking-wider text-[#8d7d6e]">Child</small>}
                        </span>
                        <input
                          type="checkbox"
                          checked={attendance[guest.id] ?? guest.attending}
                          onChange={event => setAttendance(current => ({ ...current, [guest.id]: event.target.checked }))}
                          className="h-5 w-5 accent-[#c96b3c]"
                        />
                      </label>
                      {guest.plus_one_allowed && (
                        <label className="mt-2 flex items-center justify-between gap-3 text-sm text-[#765948]">
                          <span>Bringing a plus-one?</span>
                          <input
                            type="checkbox"
                            checked={plusOnes[guest.id] ?? guest.plus_one_attending}
                            onChange={event => setPlusOnes(current => ({ ...current, [guest.id]: event.target.checked }))}
                            className="h-4 w-4 accent-[#c96b3c]"
                          />
                        </label>
                      )}
                      <input
                        name={`diet-${guest.id}`}
                        defaultValue={guest.dietary_requirements}
                        maxLength={300}
                        placeholder="Dietary requirements (if any)"
                        className="mt-3 w-full border-b border-[#cdbda7] bg-transparent py-2 text-sm text-[#3b271c] outline-none placeholder:text-[#9b8d80] focus:border-[#c96b3c]"
                      />
                    </fieldset>
                  ))}
                  <button
                    disabled={saving}
                    className="mt-3 w-full bg-[#c96b3c] py-3 text-[11px] font-semibold uppercase tracking-[.24em] text-[#21150f] transition-colors hover:bg-[#ac542d] disabled:opacity-60"
                  >
                    {saving ? "Saving…" : "Confirm attendance"}
                  </button>
                </form>
              )}
              {error && <p className="mt-4 text-sm text-[#bc5d35]">{error}</p>}
              {saved && (
                <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="mt-8 border-y border-dashed border-[#c96b3c]/50 py-7 text-center">
                  <QRCodeSVG value={qrPayload} size={156} level="M" includeMargin className="mx-auto" />
                  <p className="mt-5 text-[10px] font-semibold uppercase tracking-[.32em] text-[#c96b3c]">Gate pass code</p>
                  <p className="mt-2 font-mono text-2xl tracking-[.22em] text-[#3b271c]">{household.passcode}</p>
                  <p className="mt-4 text-xs text-[#765948]">Please show this code at the entrance.</p>
                  <a
                    href="/api/invitation/pdf"
                    download="Daniel-and-Isata-Wedding-Invitation.pdf"
                    className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 bg-[#c96b3c] px-5 py-3 text-[10px] font-semibold uppercase tracking-[.2em] text-[#21150f] transition hover:bg-[#ac542d]"
                  >
                    Download invitation PDF
                  </a>
                  <p className="mt-2 text-xs text-[#765948]">Includes the invitation and wedding program.</p>
                </motion.div>
              )}
            </motion.section>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}