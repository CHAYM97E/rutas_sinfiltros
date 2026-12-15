"use client";

import dynamic from "next/dynamic";

// Dynamic import bach ma y3tich error f Next.js
const RouteMap = dynamic(() => import("@/components/route-map"), {
  ssr: false,
  loading: () => (
    <div className="h-[500px] flex items-center justify-center bg-gray-100 rounded-xl text-gray-500 font-bold">
      Jari l-kharita...
    </div>
  ),
});

export default function TestRoutePage() {
  return (
    <main className="min-h-screen bg-white p-10">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center text-gray-800">
          Kharita dyal Route (Test)
        </h1>
        
        {/* Hna fin kayban l-kharita */}
        <RouteMap
          stops={[]}
          routeOrder={[
            "Marrakech", "Ait Ben Haddou", "Ouarzazate", "Skoura",
            "Dades Valley", "Todra Gorge", "Merzouga", "Midelt",
            "Azrou", "Ifrane", "Fez"
          ]}
          title="Marrakech â†’ Fez"
          subtitle="Sahara Â· Atlas Â· 3 dÃ­as"
          mapFullUrl="https://www.google.com/maps"
        />
      </div>
    </main>
  );
}
