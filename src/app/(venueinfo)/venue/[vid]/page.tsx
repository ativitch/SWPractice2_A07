import Image from "next/image";

const venueMap = new Map([
  [
    "001",
    {
      name: "The Bloom Pavilion",
      image: "/img/bloom.jpg",
    },
  ],
  [
    "002",
    {
      name: "Spark Space",
      image: "/img/sparkspace.jpg",
    },
  ],
  [
    "003",
    {
      name: "The Grand Table",
      image: "/img/grandtable.jpg",
    },
  ],
]);

export default async function VenueDetailPage({
  params,
}: {
  params: Promise<{ vid: string }>;
}) {
  const { vid } = await params;
  const venue = venueMap.get(vid);

  if (!venue) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-zinc-800 text-white">
        <h1 className="text-3xl font-bold">Venue not found</h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-zinc-800 px-6 py-20">
      <div className="mx-auto max-w-6xl border border-gray-500 bg-white px-6 py-12">
        <div className="flex items-center gap-8">
          <div className="flex h-[400px] w-[720px] shrink-0 items-center justify-center rounded-[24px] border-2 border-gray-400 bg-[#e8dec8] overflow-hidden">
            <Image
              src={venue.image}
              alt={venue.name}
              width={720}
              height={400}
              className="h-full w-full object-cover"
            />
          </div>

          <h1 className="text-3xl font-normal text-gray-900">
            {venue.name}
          </h1>
        </div>
      </div>
    </main>
  );
}