"use client";
import { FormEvent, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import type { MemoryPhoto } from "@/lib/types";

type WindowInfo = { open: boolean; locked: boolean; opensAt: string; closesAt: string };

export default function MemoryWall() {
  const [photos, setPhotos] = useState<MemoryPhoto[]>([]);
  const [windowInfo, setWindowInfo] = useState<WindowInfo | null>(null);
  const [guestName, setGuestName] = useState("");
  const [caption, setCaption] = useState("");
  const [imageData, setImageData] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);

  async function loadPhotos() {
    try {
      const res = await fetch("/api/memory/photos");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setPhotos(data.photos);
      setWindowInfo(data.window);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load memory wall");
    }
  }

  useEffect(() => { loadPhotos(); }, []);

  function handleFile(file: File | undefined) {
    if (!file) return;
    if (!file.type.startsWith("image/")) { setError("Please choose an image file."); return; }
    if (file.size > 5 * 1024 * 1024) { setError("Image must be under 5MB."); return; }
    const reader = new FileReader();
    reader.onload = () => setImageData(String(reader.result));
    reader.readAsDataURL(file);
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    if (!imageData) { setError("Please choose a photo."); return; }
    setUploading(true);
    setError("");
    setMessage("");
    try {
      const res = await fetch("/api/memory/photos", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ guest_name: guestName, caption, image_data: imageData })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setMessage(data.flagged ? "Your photo was flagged by our safety filter and will not be shown." : "Your photo has been submitted. It will appear once approved.");
      setImageData(null);
      setCaption("");
      if (fileInput.current) fileInput.current.value = "";
      loadPhotos();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Upload failed");
    } finally {
      setUploading(false);
    }
  }

  const isOpen = windowInfo?.open ?? false;
  const isLocked = windowInfo?.locked ?? false;

  return (
    <section className="mx-auto mt-28 max-w-[46rem] border-t border-[#c96b3c]/15 pt-16 pb-8">
      <div className="text-center">
        <p className="text-[10px] font-semibold uppercase tracking-[.38em] text-[#c96b3c]">Share the moment</p>
        <h2 className="mt-3 font-serif text-4xl text-[#f5efe6]">Memory wall</h2>
        <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-[#c1a58f]">
          Snap a photo from your phone and share it with everyone celebrating. Photos appear here for all guests to enjoy.
        </p>
      </div>

      {!isOpen && (
        <div className="mt-8 rounded-xl border border-[#c96b3c]/20 bg-[#352319] p-6 text-center">
          <p className="font-serif text-xl text-[#f5efe6]">
            {isLocked ? "The memory wall is now closed." : "The memory wall opens on the wedding day."}
          </p>
          {windowInfo && !isLocked && (
            <p className="mt-2 text-sm text-[#c1a58f]">
              Opens {new Date(windowInfo.opensAt).toLocaleDateString()} at {new Date(windowInfo.opensAt).toLocaleTimeString()}
            </p>
          )}
        </div>
      )}

      {isOpen && (
        <form onSubmit={submit} className="mt-8 rounded-xl border border-[#c96b3c]/20 bg-[#352319] p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-[#f5efe6]">
              Your name
              <input required value={guestName} onChange={(e) => setGuestName(e.target.value)} maxLength={80} placeholder="e.g. Amara" className="mt-1 w-full rounded-lg border border-[#c96b3c]/20 bg-[#21150f] px-3 py-2 text-sm text-[#f5efe6] placeholder:text-[#765948] outline-none focus:border-[#c96b3c]" />
            </label>
            <label className="block text-sm font-semibold text-[#f5efe6]">
              Caption (optional)
              <input value={caption} onChange={(e) => setCaption(e.target.value)} maxLength={200} placeholder="A moment to remember…" className="mt-1 w-full rounded-lg border border-[#c96b3c]/20 bg-[#21150f] px-3 py-2 text-sm text-[#f5efe6] placeholder:text-[#765948] outline-none focus:border-[#c96b3c]" />
            </label>
          </div>
          <div className="mt-4">
            <input ref={fileInput} type="file" accept="image/*" capture="environment" onChange={(e) => handleFile(e.target.files?.[0])} className="hidden" id="memory-photo" />
            <label htmlFor="memory-photo" className="flex cursor-pointer items-center justify-center gap-2 rounded-lg border-2 border-dashed border-[#c96b3c]/30 bg-[#21150f]/50 px-4 py-6 text-sm font-semibold text-[#c96b3c] hover:bg-[#21150f]">
              {imageData ? "Change photo" : "📷 Take a photo or choose one"}
            </label>
            {imageData && <img src={imageData} alt="Preview" className="mt-3 max-h-64 w-full rounded-lg object-cover" />}
          </div>
          <button disabled={uploading} className="mt-4 w-full bg-[#c96b3c] py-3 text-[11px] font-semibold uppercase tracking-[.24em] text-[#21150f] disabled:opacity-60 hover:bg-[#ac542d] transition-colors">
            {uploading ? "Uploading…" : "Share to memory wall"}
          </button>
          {message && <p className="mt-3 text-center text-sm text-emerald-500">{message}</p>}
          {error && <p className="mt-3 text-center text-sm text-red-400">{error}</p>}
        </form>
      )}

      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {photos.map((photo, index) => (
          <motion.figure key={photo.id} initial={{ opacity: 0, scale: .96 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: index * .05 }} className="overflow-hidden rounded-lg border border-[#c96b3c]/15 bg-[#352319] shadow-sm">
            <img src={photo.image_data} alt={photo.caption || `Photo by ${photo.guest_name}`} className="aspect-square w-full object-cover" />
            <figcaption className="p-3">
              <p className="text-xs font-semibold text-[#f5efe6]">{photo.guest_name}</p>
              {photo.caption && <p className="mt-0.5 text-xs text-[#c1a58f]">{photo.caption}</p>}
            </figcaption>
          </motion.figure>
        ))}
        {photos.length === 0 && isOpen && (
          <p className="col-span-full py-10 text-center text-sm text-[#c1a58f]">No photos yet. Be the first to share a moment!</p>
        )}
      </div>
    </section>
  );
}