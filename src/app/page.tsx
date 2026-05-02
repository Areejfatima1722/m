"use client";
import { useState } from "react";

type PageType = "home" | "episodes" | "hosts" | "categories" | "contact";

export default function Page() {
  const [page, setPage] = useState<PageType>("home");

  const img: Record<PageType, string> = {
    home: "https://images.unsplash.com/photo-1518444065439-e933c06ce9cd",
    episodes: "https://images.unsplash.com/photo-1589903308904-1010c2294adc",
    hosts: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f",
    categories: "https://images.unsplash.com/photo-1511379938547-c1f69419868d",
    contact: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4",
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-900 text-white">
      <nav className="flex justify-between p-4 bg-black">
        <h1>Podcast</h1>
        <div className="flex gap-6">
          {(["home","episodes","hosts","categories","contact"] as PageType[]).map(p=>(
            <button key={p} onClick={()=>setPage(p)}>{p}</button>
          ))}
        </div>
      </nav>

      <div className="flex-1 p-6">
        <img src={img[page]} className="rounded"/>
      </div>

      <footer className="text-center p-4 bg-black mt-auto">© 2026</footer>
    </div>
  );
}