import "server-only";
import { promises as fs } from "fs";
import path from "path";
import type { Household, MemoryPhoto, MemoryStore, Store } from "./types";

const dataFile = path.join(process.cwd(), "data", "households.json");
const memoryFile = path.join(process.cwd(), "data", "memory.json");
const normalise = (code: string) => code.trim().toUpperCase();
let writeQueue = Promise.resolve();

async function readStore(): Promise<Store> { return JSON.parse(await fs.readFile(dataFile, "utf8")) as Store; }
async function writeStore(store: Store) { await fs.writeFile(dataFile, JSON.stringify(store, null, 2) + "\n", "utf8"); }
async function readMemory(): Promise<MemoryStore> {
  try { return JSON.parse(await fs.readFile(memoryFile, "utf8")) as MemoryStore; }
  catch { return { photos: [] }; }
}
async function writeMemory(store: MemoryStore) { await fs.writeFile(memoryFile, JSON.stringify(store, null, 2) + "\n", "utf8"); }

export async function householdByCode(code: string) { const store = await readStore(); return store.households.find((item) => item.passcode === normalise(code)) ?? null; }
export async function listHouseholds() { const store = await readStore(); return store.households; }
export async function createHousehold(input: Omit<Household, "id" | "passcode" | "rsvp_status" | "checked_in" | "checked_in_at">) {
  const store = await readStore();
  const id = crypto.randomUUID();
  const passcode = `WED-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
  const household: Household = {
    ...input,
    id,
    passcode,
    rsvp_status: "pending",
    checked_in: false,
    checked_in_at: null,
    guests: input.guests.map((guest) => ({ ...guest, id: crypto.randomUUID(), household_id: id }))
  };
  store.households.push(household);
  await writeStore(store);
  return household;
}
export async function updateHousehold(code: string, input: Partial<Household>) {
  const store = await readStore();
  const household = store.households.find((item) => item.passcode === normalise(code));
  if (!household) return null;
  Object.assign(household, input);
  await writeStore(store);
  return household;
}
export async function deleteHousehold(code: string) {
  const store = await readStore();
  const index = store.households.findIndex((item) => item.passcode === normalise(code));
  if (index === -1) return false;
  store.households.splice(index, 1);
  await writeStore(store);
  return true;
}
export async function saveRsvp(code: string, guests: Household["guests"]) {
  const store = await readStore(); const household = store.households.find((item) => item.passcode === normalise(code));
  if (!household) return null;
  const allowed = new Set(household.guests.map((guest) => guest.id));
  if (guests.length !== household.guests.length || guests.some((guest) => !allowed.has(guest.id))) throw new Error("Invalid guest list");
  household.guests = household.guests.map((current) => { const update = guests.find((guest) => guest.id === current.id)!; return { ...current, attending: Boolean(update.attending), dietary_requirements: String(update.dietary_requirements ?? "").trim().slice(0, 300), plus_one_attending: current.plus_one_allowed && Boolean(update.plus_one_attending) }; });
  household.rsvp_status = household.guests.some((guest) => guest.attending) ? "attending" : "declined";
  await writeStore(store); return household;
}
export async function checkIn(code: string) {
  let resolveResult!: (value: { household: Household | null; alreadyCheckedIn: boolean }) => void;
  const result = new Promise<{ household: Household | null; alreadyCheckedIn: boolean }>((resolve) => { resolveResult = resolve; });
  writeQueue = writeQueue.then(async () => {
    const store = await readStore(); const household = store.households.find((item) => item.passcode === normalise(code));
    if (!household) return resolveResult({ household: null, alreadyCheckedIn: false });
    if (household.checked_in) return resolveResult({ household, alreadyCheckedIn: true });
    household.checked_in = true; household.checked_in_at = new Date().toISOString(); await writeStore(store); resolveResult({ household, alreadyCheckedIn: false });
  }).catch((error) => { console.error("Check-in persistence failed", error); resolveResult({ household: null, alreadyCheckedIn: false }); });
  return result;
}

// Memory wall photo store
export async function listPhotos(status?: MemoryPhoto["status"]) {
  const store = await readMemory();
  return status ? store.photos.filter((p) => p.status === status) : store.photos;
}
export async function addPhoto(input: Omit<MemoryPhoto, "id" | "created_at" | "status">, status: MemoryPhoto["status"] = "pending") {
  const store = await readMemory();
  const photo: MemoryPhoto = { ...input, id: crypto.randomUUID(), status, created_at: new Date().toISOString() };
  store.photos.unshift(photo);
  await writeMemory(store);
  return photo;
}
export async function setPhotoStatus(id: string, status: MemoryPhoto["status"]) {
  const store = await readMemory();
  const photo = store.photos.find((p) => p.id === id);
  if (!photo) return null;
  photo.status = status;
  await writeMemory(store);
  return photo;
}