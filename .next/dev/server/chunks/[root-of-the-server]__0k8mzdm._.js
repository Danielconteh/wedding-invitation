module.exports = [
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/runtime-reacts.external.js [external] (next/dist/server/runtime-reacts.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/server/runtime-reacts.external.js", () => require("next/dist/server/runtime-reacts.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

var mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/app/api/gate/verify/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST,
    "runtime",
    ()=>runtime
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/store.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$passcode$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/passcode.ts [app-route] (ecmascript)");
;
;
;
const runtime = "nodejs";
function responseFor(household) {
    return {
        valid: true,
        household: {
            ...household,
            attending_count: household.guests.filter((g)=>g.attending).length
        }
    };
}
async function GET(request) {
    const code = new URL(request.url).searchParams.get("code") ?? "";
    const household = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["householdByCode"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$passcode$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["passcodeFromPayload"])(code));
    return household ? __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(responseFor(household)) : __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        valid: false,
        error: "Invitation not found"
    }, {
        status: 404
    });
}
async function POST(request) {
    try {
        const { payload, passcode } = await request.json();
        const household = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$store$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["householdByCode"])((0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$passcode$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["passcodeFromPayload"])(payload ?? passcode));
        if (!household) return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            valid: false,
            error: "Pass not recognised"
        }, {
            status: 404
        });
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            valid: true,
            household: {
                household_name: household.household_name,
                passcode: household.passcode,
                total_seats: household.total_seats,
                attending_count: household.guests.filter((g)=>g.attending).length,
                checked_in: household.checked_in,
                checked_in_at: household.checked_in_at
            }
        });
    } catch  {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            valid: false,
            error: "Invalid request"
        }, {
            status: 400
        });
    }
}
}),
"[project]/lib/passcode.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "passcodeFromPayload",
    ()=>passcodeFromPayload
]);
function passcodeFromPayload(payload) {
    const value = String(payload ?? "").trim();
    try {
        const parsed = JSON.parse(value);
        return typeof parsed === "object" && parsed !== null && "passcode" in parsed ? String(parsed.passcode) : "";
    } catch  {
        return value;
    }
}
}),
"[project]/lib/store.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addPhoto",
    ()=>addPhoto,
    "checkIn",
    ()=>checkIn,
    "createHousehold",
    ()=>createHousehold,
    "deleteHousehold",
    ()=>deleteHousehold,
    "householdByCode",
    ()=>householdByCode,
    "listHouseholds",
    ()=>listHouseholds,
    "listPhotos",
    ()=>listPhotos,
    "saveRsvp",
    ()=>saveRsvp,
    "setPhotoStatus",
    ()=>setPhotoStatus,
    "updateHousehold",
    ()=>updateHousehold
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs [external] (fs, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
;
;
;
const dataFile = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), "data", "households.json");
const memoryFile = __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), "data", "memory.json");
const normalise = (code)=>code.trim().toUpperCase();
let writeQueue = Promise.resolve();
async function readStore() {
    return JSON.parse(await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].readFile(dataFile, "utf8"));
}
async function writeStore(store) {
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].writeFile(dataFile, JSON.stringify(store, null, 2) + "\n", "utf8");
}
async function readMemory() {
    try {
        return JSON.parse(await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].readFile(memoryFile, "utf8"));
    } catch  {
        return {
            photos: []
        };
    }
}
async function writeMemory(store) {
    await __TURBOPACK__imported__module__$5b$externals$5d2f$fs__$5b$external$5d$__$28$fs$2c$__cjs$29$__["promises"].writeFile(memoryFile, JSON.stringify(store, null, 2) + "\n", "utf8");
}
async function householdByCode(code) {
    const store = await readStore();
    return store.households.find((item)=>item.passcode === normalise(code)) ?? null;
}
async function listHouseholds() {
    const store = await readStore();
    return store.households;
}
async function createHousehold(input) {
    const store = await readStore();
    const id = crypto.randomUUID();
    const passcode = `WED-${Math.random().toString(36).slice(2, 6).toUpperCase()}`;
    const household = {
        ...input,
        id,
        passcode,
        rsvp_status: "pending",
        checked_in: false,
        checked_in_at: null,
        guests: input.guests.map((guest)=>({
                ...guest,
                id: crypto.randomUUID(),
                household_id: id
            }))
    };
    store.households.push(household);
    await writeStore(store);
    return household;
}
async function updateHousehold(code, input) {
    const store = await readStore();
    const household = store.households.find((item)=>item.passcode === normalise(code));
    if (!household) return null;
    Object.assign(household, input);
    await writeStore(store);
    return household;
}
async function deleteHousehold(code) {
    const store = await readStore();
    const index = store.households.findIndex((item)=>item.passcode === normalise(code));
    if (index === -1) return false;
    store.households.splice(index, 1);
    await writeStore(store);
    return true;
}
async function saveRsvp(code, guests) {
    const store = await readStore();
    const household = store.households.find((item)=>item.passcode === normalise(code));
    if (!household) return null;
    const allowed = new Set(household.guests.map((guest)=>guest.id));
    if (guests.length !== household.guests.length || guests.some((guest)=>!allowed.has(guest.id))) throw new Error("Invalid guest list");
    household.guests = household.guests.map((current)=>{
        const update = guests.find((guest)=>guest.id === current.id);
        return {
            ...current,
            attending: Boolean(update.attending),
            dietary_requirements: String(update.dietary_requirements ?? "").trim().slice(0, 300),
            plus_one_attending: current.plus_one_allowed && Boolean(update.plus_one_attending)
        };
    });
    household.rsvp_status = household.guests.some((guest)=>guest.attending) ? "attending" : "declined";
    await writeStore(store);
    return household;
}
async function checkIn(code) {
    let resolveResult;
    const result = new Promise((resolve)=>{
        resolveResult = resolve;
    });
    writeQueue = writeQueue.then(async ()=>{
        const store = await readStore();
        const household = store.households.find((item)=>item.passcode === normalise(code));
        if (!household) return resolveResult({
            household: null,
            alreadyCheckedIn: false
        });
        if (household.checked_in) return resolveResult({
            household,
            alreadyCheckedIn: true
        });
        household.checked_in = true;
        household.checked_in_at = new Date().toISOString();
        await writeStore(store);
        resolveResult({
            household,
            alreadyCheckedIn: false
        });
    }).catch((error)=>{
        console.error("Check-in persistence failed", error);
        resolveResult({
            household: null,
            alreadyCheckedIn: false
        });
    });
    return result;
}
async function listPhotos(status) {
    const store = await readMemory();
    return status ? store.photos.filter((p)=>p.status === status) : store.photos;
}
async function addPhoto(input, status = "pending") {
    const store = await readMemory();
    const photo = {
        ...input,
        id: crypto.randomUUID(),
        status,
        created_at: new Date().toISOString()
    };
    store.photos.unshift(photo);
    await writeMemory(store);
    return photo;
}
async function setPhotoStatus(id, status) {
    const store = await readMemory();
    const photo = store.photos.find((p)=>p.id === id);
    if (!photo) return null;
    photo.status = status;
    await writeMemory(store);
    return photo;
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0k8mzdm._.js.map