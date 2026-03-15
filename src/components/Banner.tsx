"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Banner() {
  const router = useRouter();

  const covers = [
    "/img/cover.jpg",
    "/img/cover2.jpg",
    "/img/cover3.jpg",
    "/img/cover4.jpg",
  ];

  const [index, setIndex] = useState(0);

  return (
    <section
      className="relative w-full h-[420px] md:h-[520px] overflow-hidden"
      onClick={() => setIndex((prev) => (prev + 1) % covers.length)}
    >
      <Image
        src={covers[index]}
        alt="Event venue banner"
        fill
        priority
        className="object-cover"
      />

      <div className="absolute inset-0 bg-black/35" />

      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-white">
        <h1 className="text-3xl md:text-5xl font-bold">
          where every event finds its venue
        </h1>

        <p className="mt-4 max-w-4xl text-base md:text-xl">
          Finding the perfect venue has never been easier. Whether it&apos;s a
          wedding, corporate event, or private party, we connect you to the
          perfect place.
        </p>
      </div>

      <button
        className="absolute bottom-6 right-6 rounded-xl bg-cyan-500 px-6 py-3 text-lg font-semibold text-white shadow-lg transition hover:bg-cyan-600"
        onClick={(e) => {
          e.stopPropagation();
          router.push("/venue");
        }}
      >
        Select Venue
      </button>
    </section>
  );
}