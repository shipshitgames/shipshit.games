import type { Metadata } from "next";
import Link from "next/link";
import { SignInButton } from "@clerk/nextjs";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Asset Lab",
  description:
    "The Ship Shit Games Asset Lab: generate, slice, and download game sprites.",
};

export default function HomePage() {
  return (
    <main className="min-h-[calc(100vh-4rem)] px-6 py-20">
      <section className="mx-auto max-w-7xl">
        <p className="font-display text-xs font-bold uppercase tracking-[0.35em] text-hellfire">
          Asset Lab
        </p>
        <h1 className="text-glow mt-5 max-w-4xl font-display text-5xl font-bold uppercase leading-[0.92] text-bone sm:text-7xl">
          Generate game sprites.
        </h1>
        <p className="mt-7 max-w-2xl text-lg leading-relaxed text-ash">
          Sign in to create sprites with the studio art bible, slice pose
          sheets, and download the frames.
        </p>
        <div className="mt-9 flex flex-wrap gap-3">
          <Link
            href="/assets"
            className="inline-flex items-center gap-2 rounded-md bg-blood px-6 py-3 font-display text-sm font-bold uppercase tracking-widest text-bone shadow-ember hover:bg-blood-hot"
          >
            Open Asset Lab
            <ArrowRight aria-hidden="true" />
          </Link>
          <SignInButton mode="modal">
            <button
              type="button"
              className="rounded-md border border-gunmetal px-6 py-3 font-display text-sm font-bold uppercase tracking-widest text-bone hover:border-hellfire hover:text-hellfire"
            >
              Sign in
            </button>
          </SignInButton>
        </div>
      </section>
    </main>
  );
}
