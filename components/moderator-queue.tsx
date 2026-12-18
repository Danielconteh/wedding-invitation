"use client";
import { useEffect, useState } from "react";
import type { MemoryPhoto } from "@/lib/types";

export default function ModeratorQueue() {
  const [pending, setPending] = useState<MemoryPhoto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function load() {
    setLoading(true);
    try {
      const res = await fetch("/api/memory/photos?status=pending");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setPending(data.photos);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load queue");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { load(); }, []);

  async function moderate(id: string, status: "approved" | "rejected") {
    const res = await fetch("/api/memory/moderate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status })
    });
    if (res.ok) load();
  }

  return (
    <section className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-serif text-2xl">Photo moderation queue</h2>
          <p className="mt-1 text-sm text-stone-400">Approve or reject guest photos before they appear publicly (pre-approval mode).</p>
        </div>
        <span className="rounded-full bg-[#d8b768]/20 px-3 py-1 text-xs font-semibold text-[#d8b768]">{pending.length} pending</span>
      </div>

      {pending.length === 0 && !loading && <p className="mt-6 text-center text-stone-400">The queue is clear. No photos awaiting approval.</p>}
      {loading && <p className="mt-6 text-center text-stone-400">Loading…</p>}
      {error && <p className="mt-6 text-center text-red-400">{error}</p>}

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {pending.map((photo) => (
          <figure key={photo.id} className="overflow-hidden rounded-xl bg-stone-900">
            <img src={photo.image_data} alt={photo.caption || `Photo by ${photo.guest_name}`} className="aspect-square w-full object-cover" />
            <figcaption className="p-4">
              <p className="text-sm font-semibold">{photo.guest_name}</p>
              {photo.caption && <p className="mt-1 text-xs text-stone-400">{photo.caption}</p>}
              <div className="mt-3 flex gap-2">
                <button onClick={() => moderate(photo.id, "approved")} className="flex-1 rounded-lg bg-emerald-600 py-2 text-xs font-semibold text-white hover:bg-emerald-500">Approve</button>
                <button onClick={() => moderate(photo.id, "rejected")} className="flex-1 rounded-lg bg-red-600 py-2 text-xs font-semibold text-white hover:bg-red-500">Reject</button>
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}