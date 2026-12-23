"use client";
import { FormEvent, useEffect, useState } from "react";
import type { Guest, Household } from "@/lib/types";

type NewGuest = { full_name: string; is_child: boolean; plus_one_allowed: boolean; table_number: string; seat_number: string };
type NewHousehold = { household_name: string; phone: string; email: string; total_seats: number; guests: NewGuest[] };

const emptyGuest = (): NewGuest => ({ full_name: "", is_child: false, plus_one_allowed: false, table_number: "", seat_number: "" });
const emptyHousehold = (): NewHousehold => ({ household_name: "", phone: "", email: "", total_seats: 1, guests: [emptyGuest()] });

export default function AdminDashboard() {
  const [households, setHouseholds] = useState<Household[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<NewHousehold>(emptyHousehold());
  const [saving, setSaving] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  async function refresh() {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/households");
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setHouseholds(data.households);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to load guests");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => { refresh(); }, []);

  function inviteUrl(code: string) {
    return `${window.location.origin}/invite?code=${encodeURIComponent(code)}`;
  }

  async function copyLink(code: string) {
    await navigator.clipboard.writeText(inviteUrl(code));
    setCopied(code);
    setTimeout(() => setCopied(null), 2000);
  }

  function shareLink(code: string, method: "whatsapp" | "sms" | "email") {
    const url = inviteUrl(code);
    const household = households.find((h) => h.passcode === code);
    const name = household?.household_name ?? "guest";
    const text = `You're invited to Daniel & Isata's wedding! Open your personal invitation: ${url}`;
    if (method === "whatsapp") {
      const phone = (household?.phone ?? "").replace(/[^0-9]/g, "");
      window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, "_blank");
    } else if (method === "sms") {
      window.open(`sms:${household?.phone ?? ""}?body=${encodeURIComponent(text)}`, "_blank");
    } else {
      window.location.href = `mailto:${household?.email ?? ""}?subject=${encodeURIComponent("Your wedding invitation")}&body=${encodeURIComponent(text)}`;
    }
  }

  async function deleteHousehold(code: string) {
    if (!confirm("Delete this household and all their guests?")) return;
    const res = await fetch(`/api/admin/households/${code}`, { method: "DELETE" });
    if (res.ok) refresh();
  }

  function updateGuest(index: number, patch: Partial<NewGuest>) {
    setForm((f) => ({ ...f, guests: f.guests.map((g, i) => i === index ? { ...g, ...patch } : g) }));
  }

  async function submit(event: FormEvent) {
    event.preventDefault();
    setSaving(true);
    setError("");
    try {
      const res = await fetch("/api/admin/households", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setForm(emptyHousehold());
      setShowForm(false);
      refresh();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Failed to create household");
    } finally {
      setSaving(false);
    }
  }

  const stats = {
    total: households.length,
    attending: households.filter((h) => h.rsvp_status === "attending").length,
    declined: households.filter((h) => h.rsvp_status === "declined").length,
    checkedIn: households.filter((h) => h.checked_in).length
  };

  return (
    <main className="min-h-screen bg-stone-950 px-4 py-8 text-white">
      <div className="mx-auto max-w-6xl">
        <header className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.28em] text-[#d8b768]">Admin panel</p>
            <h1 className="mt-2 font-serif text-4xl">Guest management</h1>
          </div>
          <button onClick={() => setShowForm((s) => !s)} className="rounded-lg bg-wine px-5 py-2.5 text-sm font-semibold text-white hover:bg-wine/90">
            {showForm ? "Close form" : "+ Add household"}
          </button>
        </header>

        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: "Households", value: stats.total },
            { label: "Attending", value: stats.attending },
            { label: "Declined", value: stats.declined },
            { label: "Checked in", value: stats.checkedIn }
          ].map((s) => (
            <div key={s.label} className="rounded-xl bg-white/5 p-4">
              <p className="text-xs uppercase tracking-wider text-stone-400">{s.label}</p>
              <p className="mt-1 font-serif text-3xl text-[#d8b768]">{s.value}</p>
            </div>
          ))}
        </div>

        {showForm && (
          <form onSubmit={submit} className="mt-8 rounded-2xl bg-white p-6 text-stone-900 shadow-xl">
            <h2 className="font-serif text-2xl">New household</h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <label className="block text-sm font-semibold">
                Household name
                <input required value={form.household_name} onChange={(e) => setForm({ ...form, household_name: e.target.value })} className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-wine" />
              </label>
              <label className="block text-sm font-semibold">
                Phone
                <input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+232 76 000 000" className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-wine" />
              </label>
              <label className="block text-sm font-semibold">
                Email
                <input type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="mt-1 w-full rounded-lg border border-stone-300 px-3 py-2 outline-none focus:border-wine" />
              </label>
            </div>
            <div className="mt-4">
              <p className="text-sm font-semibold">Guests</p>
              {form.guests.map((guest, index) => (
                <div key={index} className="mt-3 grid gap-3 rounded-lg border border-stone-200 p-3 sm:grid-cols-5">
                  <input required value={guest.full_name} onChange={(e) => updateGuest(index, { full_name: e.target.value })} placeholder="Full name" className="rounded-lg border border-stone-300 px-3 py-2 text-sm outline-none focus:border-wine sm:col-span-2" />
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={guest.is_child} onChange={(e) => updateGuest(index, { is_child: e.target.checked })} className="accent-wine" /> Child
                  </label>
                  <label className="flex items-center gap-2 text-sm">
                    <input type="checkbox" checked={guest.plus_one_allowed} onChange={(e) => updateGuest(index, { plus_one_allowed: e.target.checked })} className="accent-wine" /> +1 allowed
                  </label>
                  <div className="flex gap-2">
                    <input value={guest.table_number} onChange={(e) => updateGuest(index, { table_number: e.target.value })} placeholder="Table" className="w-16 rounded-lg border border-stone-300 px-2 py-2 text-sm outline-none focus:border-wine" />
                    <input value={guest.seat_number} onChange={(e) => updateGuest(index, { seat_number: e.target.value })} placeholder="Seat" className="w-16 rounded-lg border border-stone-300 px-2 py-2 text-sm outline-none focus:border-wine" />
                  </div>
                </div>
              ))}
              <button type="button" onClick={() => setForm((f) => ({ ...f, guests: [...f.guests, emptyGuest()] }))} className="mt-3 text-sm font-semibold text-wine hover:underline">+ Add guest</button>
            </div>
            <div className="mt-5 flex items-center gap-4">
              <button disabled={saving} className="rounded-lg bg-wine px-6 py-2.5 text-sm font-semibold text-white disabled:opacity-50">{saving ? "Creating…" : "Create household"}</button>
              {error && <p className="text-sm text-red-600">{error}</p>}
            </div>
          </form>
        )}

        <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/5 text-xs uppercase tracking-wider text-stone-400">
              <tr>
                <th className="px-4 py-3">Household</th>
                <th className="px-4 py-3">Passcode</th>
                <th className="px-4 py-3">Seats</th>
                <th className="px-4 py-3">RSVP</th>
                <th className="px-4 py-3">Checked in</th>
                <th className="px-4 py-3">Invite link</th>
                <th className="px-4 py-3">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {households.map((h) => (
                <tr key={h.id} className="hover:bg-white/5">
                  <td className="px-4 py-3">
                    <p className="font-semibold">{h.household_name}</p>
                    <p className="text-xs text-stone-400">{h.guests.map((g) => g.full_name).join(", ")}</p>
                  </td>
                  <td className="px-4 py-3 font-mono text-[#d8b768]">{h.passcode}</td>
                  <td className="px-4 py-3">{h.total_seats}</td>
                  <td className="px-4 py-3">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${h.rsvp_status === "attending" ? "bg-emerald-500/20 text-emerald-300" : h.rsvp_status === "declined" ? "bg-red-500/20 text-red-300" : "bg-stone-500/20 text-stone-300"}`}>
                      {h.rsvp_status}
                    </span>
                  </td>
                  <td className="px-4 py-3">{h.checked_in ? "✓" : "—"}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1.5">
                      <button onClick={() => copyLink(h.passcode)} className="rounded bg-white/10 px-2 py-1 text-xs hover:bg-white/20">{copied === h.passcode ? "Copied!" : "Copy"}</button>
                      <button onClick={() => shareLink(h.passcode, "whatsapp")} className="rounded bg-emerald-600/80 px-2 py-1 text-xs hover:bg-emerald-600">WhatsApp</button>
                      <button onClick={() => shareLink(h.passcode, "sms")} className="rounded bg-sky-600/80 px-2 py-1 text-xs hover:bg-sky-600">SMS</button>
                      <button onClick={() => shareLink(h.passcode, "email")} className="rounded bg-amber-600/80 px-2 py-1 text-xs hover:bg-amber-600">Email</button>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <button onClick={() => deleteHousehold(h.passcode)} className="text-xs text-red-400 hover:text-red-300">Delete</button>
                  </td>
                </tr>
              ))}
              {households.length === 0 && !loading && (
                <tr><td colSpan={7} className="px-4 py-8 text-center text-stone-400">No households yet. Add your first guest.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        {loading && <p className="mt-6 text-center text-stone-400">Loading guests…</p>}
      </div>
    </main>
  );
}