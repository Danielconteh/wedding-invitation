import Link from "next/link";
export default function Home() {
  return (
    <main className="min-h-screen grid place-items-center p-6 text-center">
      <div>
        <p className="font-serif text-4xl text-wine">A Celebration of Love</p>
        <p className="mt-3 text-stone-600">Open your personal invitation using the code from your host.</p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link className="inline-block rounded-full bg-wine px-6 py-3 text-sm font-semibold text-white" href="/invite?code=WED-8K2P">View sample invitation</Link>
          <Link className="inline-block rounded-full border border-wine px-6 py-3 text-sm font-semibold text-wine" href="/admin">Admin dashboard</Link>
        </div>
      </div>
    </main>
  );
}