import type { Config } from "tailwindcss";
const config: Config = { content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}"], theme: { extend: { fontFamily: { serif: ["Georgia", "serif"] }, colors: { wine: "#681c2b", cream: "#fffaf0", gold: "#b99150" } } }, plugins: [] };
export default config;
