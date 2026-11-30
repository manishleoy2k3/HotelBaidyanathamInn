import Link from "next/link";
import { hotelConfig } from "@/config/hotel";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-2xl flex-col items-center justify-center px-4 py-20 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-forest">
        404
      </p>
      <h1 className="mt-2 font-serif text-4xl font-semibold text-deep-green sm:text-5xl">
        Page Not Found
      </h1>
      <p className="mt-4 text-base text-charcoal/80">
        The page you are looking for could not be found. Return to{" "}
        {hotelConfig.name} homepage or contact reception for assistance.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link
          href="/"
          className="rounded-full bg-forest px-6 py-3 text-sm font-semibold text-ivory hover:bg-deep-green"
        >
          Return Home
        </Link>
        <Link
          href="/contact"
          className="rounded-full border border-forest/30 px-6 py-3 text-sm font-semibold text-forest hover:bg-forest hover:text-ivory"
        >
          Contact Reception
        </Link>
      </div>
    </div>
  );
}
